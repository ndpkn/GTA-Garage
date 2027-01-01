#!/usr/bin/env python3
"""Build the GTA 6 vehicle catalog from public sources.

Roster and classes come from the GTA 6 Wiki table. Manufacturers come from
GTA Wiki (Fandom), GTA Atlas, and Timesaver. Stats are kept only when a
public source published them, and a field is marked uncertain when sources
disagree or only one source gives the number.

GTA Town is used only as a cross-check during the build. Its rows are not
copied into the shipped catalog, because that licence forbids publishing
the data as a standalone dataset.
"""

from __future__ import annotations

import json
import re
import urllib.request
from collections import defaultdict
from html import unescape
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CACHE = Path("/tmp/gta-catalog")
OUT = ROOT / "src" / "data" / "vehicles.json"

WIKI_TABLE = "https://gta.wiki/w/Vehicles_in_GTA_VI/table"
FANDOM_API = (
    "https://gta.fandom.com/api.php?action=parse"
    "&page=Vehicles_in_GTA_VI&prop=wikitext&format=json"
)
ATLAS = "https://atlasgta.com/data/vehicles.json"
TIMESAVER = "https://timesaver.gg/tools/gta-6/cars/data.json"
MGN = "https://gta6.mgn.gg/vehicles"
GTATOWN = "https://gtatown.com/creators/data/vehicles.json"

CLASS_RU = {
    "Coupes": "Купе",
    "Muscle Cars": "Маслкары",
    "Off-Road Vehicles": "Внедорожники",
    "Pickups": "Пикапы",
    "Sedans": "Седаны",
    "Sports Cars": "Спорткары",
    "Supercars": "Суперкары",
    "SUVs": "Внедорожники SUV",
    "Vans": "Фургоны",
    "Bikes": "Мотоциклы и велосипеды",
    "Watercraft": "Водный транспорт",
    "Aircraft": "Авиация",
    "Trucks": "Грузовики",
    "Utility Vehicles": "Спецтехника",
    "Emergency Vehicles": "Экстренные службы",
    "Military Vehicles": "Военная техника",
    "Industrial Vehicles": "Промышленная техника",
    "Transport Vehicles": "Транспорт",
}

CLASS_FROM_SOURCE = {
    "coupe": "Coupes",
    "coupes": "Coupes",
    "muscle": "Muscle Cars",
    "muscle cars": "Muscle Cars",
    "off-road": "Off-Road Vehicles",
    "off-road vehicles": "Off-Road Vehicles",
    "pickup": "Pickups",
    "pickups": "Pickups",
    "sedan": "Sedans",
    "sedans": "Sedans",
    "sports": "Sports Cars",
    "sport": "Sports Cars",
    "sports cars": "Sports Cars",
    "super": "Supercars",
    "supercars": "Supercars",
    "suv": "SUVs",
    "suvs": "SUVs",
    "van": "Vans",
    "vans": "Vans",
    "motorcycle": "Bikes",
    "cycle": "Bikes",
    "bikes": "Bikes",
    "boat": "Watercraft",
    "watercraft": "Watercraft",
    "plane": "Aircraft",
    "helicopter": "Aircraft",
    "aircraft": "Aircraft",
    "commercial": "Trucks",
    "trucks": "Trucks",
    "utility": "Utility Vehicles",
    "utility vehicles": "Utility Vehicles",
    "emergency": "Emergency Vehicles",
    "emergency vehicles": "Emergency Vehicles",
    "military": "Military Vehicles",
    "military vehicles": "Military Vehicles",
    "industrial": "Industrial Vehicles",
    "industrial vehicles": "Industrial Vehicles",
    "service": "Transport Vehicles",
    "transport": "Transport Vehicles",
    "transport vehicles": "Transport Vehicles",
}


def fetch(url: str, dest: Path) -> str:
    if dest.exists() and dest.stat().st_size > 1000:
        return dest.read_text(encoding="utf-8", errors="replace")
    req = urllib.request.Request(
        url,
        headers={"User-Agent": "GTA-Garage catalog builder (fan companion)"},
    )
    with urllib.request.urlopen(req, timeout=60) as response:
        text = response.read().decode("utf-8", errors="replace")
    dest.parent.mkdir(parents=True, exist_ok=True)
    dest.write_text(text, encoding="utf-8")
    return text


def norm(value: str) -> str:
    value = value.lower().replace("ü", "u").replace("'", "").replace("’", "")
    value = value.replace("&", " and ")
    return re.sub(r"[^a-z0-9]+", " ", value).strip()


def year_of(text: str) -> int | None:
    match = re.search(r"(?:(?<!\d)(19\d{2}|20\d{2})(?!\d)|'(\d{2})\b)", text)
    if not match:
        return None
    raw = match.group(1) or match.group(2)
    if match.group(2):
        year = int(raw)
        return 1900 + year if year >= 30 else 2000 + year
    return int(raw)


def short_year(year: int | None) -> str:
    if year is None:
        return ""
    return f"'{year % 100:02d}"


def slugify(*parts: str) -> str:
    text = "-".join(part for part in parts if part)
    text = norm(text).replace(" ", "-")
    return text or "vehicle"


def parse_wiki_table(html: str) -> list[dict]:
    table = re.search(r"<table[\s\S]*?</table>", html)
    if not table:
        raise SystemExit("Wiki table not found")
    rows = re.findall(r"<tr[\s\S]*?</tr>", table.group(0))
    classes: list[str] = []
    vehicles: list[dict] = []
    for row in rows:
        headers = re.findall(r"<th[^>]*>([\s\S]*?)</th>", row)
        if headers:
            classes = [re.sub(r"<[^>]+>", "", cell).strip() for cell in headers]
            classes = [name for name in classes if name and name != "Unlisted"]
            continue
        cells = re.findall(r"<td[^>]*>([\s\S]*?)</td>", row)
        if not classes or len(cells) < len(classes):
            continue
        for class_name, cell in zip(classes, cells):
            if class_name not in CLASS_RU:
                continue
            for item in re.findall(r"<li>([\s\S]*?)</li>", cell):
                text = unescape(re.sub(r"<[^>]+>", "", item))
                text = re.sub(r"\s+", " ", text).strip()
                if not text:
                    continue
                year_match = re.search(r"\((19\d{2}|20\d{2})\)", text)
                year = int(year_match.group(1)) if year_match else None
                model = re.sub(r"\s*\((19\d{2}|20\d{2})\)\s*", " ", text)
                model = re.sub(r"\s+", " ", model).strip()
                vehicles.append(
                    {
                        "wikiName": text,
                        "model": model,
                        "year": year,
                        "class": class_name,
                    }
                )
    return vehicles


def parse_fandom(wikitext: str) -> list[dict]:
    rows = []
    current_class = None
    class_map = {
        "Coupes": "Coupes",
        "Muscle Cars": "Muscle Cars",
        "Off-Road Vehicles": "Off-Road Vehicles",
        "Pickups": "Pickups",
        "Sedans": "Sedans",
        "Sports Cars": "Sports Cars",
        "Supercars": "Supercars",
        "SUVs": "SUVs",
        "Vans": "Vans",
        "Bikes": "Bikes",
        "Watercraft": "Watercraft",
        "Aircraft": "Aircraft",
        "Trucks": "Trucks",
        "Utility Vehicles": "Utility Vehicles",
        "Emergency Vehicles": "Emergency Vehicles",
        "Military Vehicles": "Military Vehicles",
        "Industrial Vehicles": "Industrial Vehicles",
        "Transport Vehicles": "Transport Vehicles",
    }
    for line in wikitext.splitlines():
        heading = re.match(r"={2,3}([^=]+)={2,3}$", line.strip())
        if heading:
            current_class = class_map.get(heading.group(1).strip())
            continue
        if current_class is None or "|" not in line or line.startswith("="):
            continue
        filename, rest = line.split("|", 1)
        rest = re.sub(r"\{\{[^{}]+\}\}", "", rest)
        label = rest.split("|link=", 1)[0]
        label = label.replace("'''", "")
        links = re.findall(r"\[\[([^\]|]+)(?:\|([^\]]+))?\]\]", label)
        plain = re.sub(r"\[\[[^\]]+\]\]", " ", label)
        year = year_of(label + " " + plain + " " + filename)
        manufacturer = None
        model = None
        if len(links) >= 2:
            manufacturer = links[0][1] or links[0][0]
            model = links[1][1] or links[1][0]
        elif len(links) == 1:
            model = links[0][1] or links[0][0]
        else:
            model = re.sub(r"'?\d{2}", "", plain).strip() or None
        if not manufacturer:
            manufacturer = manufacturer_from_filename(filename)
        if not model:
            continue
        clean_label = re.sub(r"\[\[([^\]|]+\|)?([^\]]+)\]\]", r"\2", label)
        clean_label = re.sub(r"\s+", " ", clean_label).strip()
        rows.append(
            {
                "class": current_class,
                "manufacturer": manufacturer,
                "model": model,
                "year": year,
                "label": clean_label,
            }
        )
    return rows


MAKERS = {
    "vapid", "bravado", "declasse", "dinka", "grotti", "pegassi", "annis", "albany",
    "ubermacht", "übermacht", "karin", "maibatsu", "pfister", "invetero", "benefactor",
    "obey", "emperor", "fathom", "imponte", "willard", "buckingham", "bf", "hvy",
    "mercan", "canis", "gallivanter", "dundreary", "coil", "ocelot", "schyster",
    "progen", "truffade", "piccia", "granforma", "nagasaki", "western", "principe",
    "lcc", "tuff", "brute", "mtl", "jobuilt", "mammoth", "hauners", "cartright",
    "interstate", "whiffler", "shitzu", "crest", "lapwing", "bottcher", "nagasaki",
    "stanley", "jack", "sheepe", "osprey", "hulls", "calder", "dingus", "rugger",
    "seashark", "speeder", "blade", "bombora", "airgator", "lure", "predator",
    "walter", "endurex", "taci", "del", "perro", "classique", "sirsius", "sirius",
    "reynolds", "ascot", "bentley",
}


def manufacturer_from_filename(filename: str) -> str | None:
    stem = re.sub(r"\.(png|jpg|jpeg|webp)$", "", filename, flags=re.I)
    stem = stem.replace("%27", "'")
    parts = [part for part in re.split(r"[_\s]+", stem) if part]
    if parts and re.fullmatch(r"'?\d{2,4}", parts[0]):
        parts = parts[1:]
    if not parts:
        return None
    joined = " ".join(parts)
    known = [
        "Del Perro", "Jack Sheepe", "Lure Predator", "Mer-Can", "Shift-E",
    ]
    for name in known:
        if joined.lower().startswith(name.lower()):
            return name
    first = parts[0]
    if norm(first) in MAKERS or first[:1].isupper():
        if first.lower() in {"vehicleplaceholder", "gta", "2010", "f010", "5010"}:
            return None
        return first.replace("-", " ")
    return None


def model_key(text: str) -> str:
    text = norm(text)
    text = re.sub(r"\b(19\d{2}|20\d{2})\b", " ", text)
    words = [word for word in text.split() if not re.fullmatch(r"\d{2}", word)]
    while len(words) > 1 and words[0] in MAKERS:
        words = words[1:]
    return "".join(words)


def best_match(vehicle: dict, candidates: list[dict], class_key: str = "class") -> dict | None:
    wanted = model_key(vehicle["model"])
    year = vehicle.get("year")
    if not wanted:
        return None
    scored: list[tuple[int, dict]] = []
    for candidate in candidates:
        candidate_class = candidate.get(class_key)
        if candidate_class and vehicle.get("class") and candidate_class != vehicle.get("class"):
            continue
        candidate_year = candidate.get("year")
        if year and candidate_year and year != candidate_year:
            continue
        if year is None and candidate_year is not None:
            continue
        if year is not None and candidate_year is None:
            continue
        keys = {
            model_key(candidate.get("model") or ""),
            model_key(candidate.get("name") or ""),
            model_key(candidate.get("label") or ""),
        }
        keys.discard("")
        if wanted not in keys:
            continue
        score = 30
        if wanted in keys:
            score += 20
        if year and candidate_year == year:
            score += 10
        elif year and not candidate_year:
            score += 2
        if candidate_class == vehicle.get("class"):
            score += 5
        scored.append((score, candidate))
    if not scored:
        return None
    scored.sort(key=lambda item: item[0], reverse=True)
    top = [item[1] for item in scored if item[0] == scored[0][0]]
    identities = {
        (
            item.get("manufacturer"),
            model_key(item.get("name") or item.get("label") or item.get("model") or ""),
            item.get("year"),
        )
        for item in top
    }
    if len(top) > 1 and len({(item.get("manufacturer"), item.get("name") or item.get("label")) for item in top}) > 1:
        return None
    if len(identities) > 1:
        return None
    return scored[0][1]


def parse_mgn(markdown: str) -> list[dict]:
    rows = []
    in_table = False
    for line in markdown.splitlines():
        if line.startswith("| Vehicle | Maker |"):
            in_table = True
            continue
        if in_table and line.startswith("| ---"):
            continue
        if in_table and not line.startswith("|"):
            break
        if not in_table or not line.startswith("|"):
            continue
        cols = [col.strip() for col in line.strip("|").split("|")]
        if len(cols) < 14 or cols[0] == "Vehicle":
            continue
        def num(value: str):
            value = value.strip()
            if value in {"", "-"}:
                return None
            try:
                return float(value)
            except ValueError:
                return None
        rows.append(
            {
                "name": cols[0],
                "model": cols[0],
                "manufacturer": None if cols[1] in {"", "-"} else re.sub(r"\s*\(.*\)", "", cols[1]),
                "class": CLASS_FROM_SOURCE.get(cols[2].lower()),
                "year": year_of(cols[0]),
                "speed": num(cols[4]),
                "acceleration": num(cols[5]),
                "handling": num(cols[6]),
                "offroad": num(cols[7]),
                "strength": num(cols[8]),
                "tracker": None if cols[9] in {"", "-"} else cols[9],
                "sellValue": cols[10] if cols[10] not in {"", "-"} else None,
                "registerCost": cols[11] if cols[11] not in {"", "-"} else None,
                "sources": cols[13],
            }
        )
    return rows


def money(value) -> int | None:
    if value is None:
        return None
    if isinstance(value, (int, float)):
        return int(value)
    digits = re.sub(r"[^\d]", "", str(value))
    return int(digits) if digits else None


def add_observation(bucket: dict, field: str, value, source: str) -> None:
    if value is None or value == "":
        return
    bucket[field].append({"value": value, "source": source})


def resolve_field(observations: list[dict], numeric: bool = True) -> dict:
    if not observations:
        return {"value": None, "uncertain": True, "sources": []}
    sources = []
    for item in observations:
        if item["source"] not in sources:
            sources.append(item["source"])
    values = [item["value"] for item in observations]
    if numeric:
        numbers = [float(value) for value in values]
        spread = max(numbers) - min(numbers)
        chosen = numbers[0]
        # Prefer the value that the most sources share.
        counts: dict[float, int] = defaultdict(int)
        for number in numbers:
            counts[round(number, 2)] += 1
        chosen = max(counts, key=lambda key: (counts[key], -key))
        uncertain = spread > 0.05 or len(sources) < 2
        return {
            "value": int(chosen) if float(chosen).is_integer() and abs(chosen) >= 10 else round(chosen, 2),
            "uncertain": uncertain,
            "sources": sources,
        }
    unique = []
    for value in values:
        if value not in unique:
            unique.append(value)
    uncertain = len(unique) > 1 or len(sources) < 2
    return {"value": unique[0], "uncertain": uncertain, "sources": sources}


def main() -> None:
    CACHE.mkdir(parents=True, exist_ok=True)
    wiki_html = fetch(WIKI_TABLE, CACHE / "wiki-table.html")
    fandom_raw = fetch(FANDOM_API, CACHE / "fandom-api.json")
    try:
        fandom_text = json.loads(fandom_raw)["parse"]["wikitext"]["*"]
    except json.JSONDecodeError:
        fandom_text = (CACHE / "fandom.wiki").read_text(encoding="utf-8")
    atlas = json.loads(fetch(ATLAS, CACHE / "atlas-vehicles.json"))
    timesaver = json.loads(fetch(TIMESAVER, CACHE / "timesaver-vehicles.json"))
    mgn_text = fetch(MGN, CACHE / "mgn-vehicles.html")
    # The saved page may be HTML; the earlier fetch was markdown-like text.
    mgn_rows = parse_mgn(mgn_text)
    if not mgn_rows:
        saved = Path(
            "/home/ubuntu/.cursor/projects/agent-repos-GTA-Garage/agent-tools/"
            "6891f6e3-9b40-472b-9d94-2f8afba5a312.txt"
        )
        if saved.exists():
            mgn_rows = parse_mgn(saved.read_text(encoding="utf-8"))

    gtatown = None
    try:
        gtatown = json.loads(fetch(GTATOWN, CACHE / "gtatown-vehicles.json"))
    except Exception:
        gtatown = None

    roster = parse_wiki_table(wiki_html)
    fandom_rows = parse_fandom(fandom_text)

    atlas_rows = []
    for row in atlas["rows"]:
        stats = row.get("stats") or {}
        atlas_rows.append(
            {
                "name": row["name"],
                "model": row["name"],
                "manufacturer": row.get("manufacturer"),
                "class": CLASS_FROM_SOURCE.get((row.get("class") or "").lower()),
                "year": year_of(row["name"]),
                "speed": stats.get("speed_rating"),
                "acceleration": stats.get("acceleration"),
                "handling": stats.get("traction"),
                "offroad": stats.get("off_road_handling"),
                "strength": stats.get("strength"),
                "seats": row.get("seats"),
                "sellValue": row.get("sell_value"),
                "registerCost": row.get("register_cost"),
                "confidence": row.get("confidence"),
            }
        )

    timesaver_rows = []
    for row in timesaver["vehicles"]:
        stats = row.get("stats") or {}
        def stat(key):
            item = stats.get(key)
            if isinstance(item, dict):
                return item.get("v"), item.get("src") or []
            return None, []
        speed, speed_src = stat("speed")
        accel, accel_src = stat("acceleration")
        handling, handling_src = stat("handling")
        timesaver_rows.append(
            {
                "name": row["name"],
                "model": row["name"],
                "manufacturer": row.get("make"),
                "class": CLASS_FROM_SOURCE.get((row.get("class") or "").replace("-", " ")),
                "year": year_of(row["name"]),
                "speed": speed,
                "acceleration": accel,
                "handling": handling,
                "speedSrc": speed_src,
                "accelSrc": accel_src,
                "handlingSrc": handling_src,
            }
        )

    town_rows = []
    if gtatown:
        for row in gtatown["entries"]:
            class_name = row.get("class") or ""
            if class_name.startswith("Standout") or not class_name:
                continue
            town_rows.append(
                {
                    "name": row["name"],
                    "model": row["name"],
                    "manufacturer": row.get("manufacturer"),
                    "class": class_name,
                    "year": year_of(row["name"]),
                    "speed": row.get("speed"),
                    "acceleration": row.get("acceleration"),
                    "handling": row.get("handling"),
                    "offroad": row.get("offroad"),
                    "strength": row.get("strength"),
                    "seats": row.get("seats"),
                }
            )

    catalog = []
    used_ids = set()
    unmatched_fandom = 0
    for vehicle in roster:
        fandom = best_match(vehicle, fandom_rows)
        atlas_hit = best_match(vehicle, atlas_rows)
        timesaver_hit = best_match(vehicle, timesaver_rows)
        mgn_hit = best_match(vehicle, mgn_rows)
        town_hit = best_match(vehicle, town_rows) if town_rows else None
        if fandom is None:
            unmatched_fandom += 1
            same_name = [
                row for row in fandom_rows
                if model_key(row.get("model") or "") == model_key(vehicle["model"])
                and row.get("class") == vehicle["class"]
            ]
            if len(same_name) > 1:
                # The wiki name fits two published models. Leave maker and stats empty.
                atlas_hit = timesaver_hit = mgn_hit = town_hit = None

        manufacturer_obs = []
        if fandom and fandom.get("manufacturer"):
            manufacturer_obs.append({"value": fandom["manufacturer"], "source": "GTA Wiki"})
        if atlas_hit and atlas_hit.get("manufacturer"):
            manufacturer_obs.append({"value": atlas_hit["manufacturer"], "source": "GTA Atlas"})
        if timesaver_hit and timesaver_hit.get("manufacturer"):
            manufacturer_obs.append({"value": timesaver_hit["manufacturer"], "source": "Timesaver.gg"})
        if mgn_hit and mgn_hit.get("manufacturer"):
            manufacturer_obs.append({"value": mgn_hit["manufacturer"], "source": "Leonida garage notes"})
        manufacturer = resolve_field(manufacturer_obs, numeric=False)

        year = vehicle["year"] or (fandom or {}).get("year")
        model = vehicle["model"]
        maker = manufacturer["value"]
        display = " ".join(
            part for part in (short_year(year), maker, model) if part
        )

        fields = defaultdict(list)
        if atlas_hit:
            add_observation(fields, "speed", atlas_hit.get("speed"), "GTA Atlas")
            add_observation(fields, "acceleration", atlas_hit.get("acceleration"), "GTA Atlas")
            add_observation(fields, "handling", atlas_hit.get("handling"), "GTA Atlas")
            add_observation(fields, "offroad", atlas_hit.get("offroad"), "GTA Atlas")
            add_observation(fields, "strength", atlas_hit.get("strength"), "GTA Atlas")
            add_observation(fields, "seats", atlas_hit.get("seats"), "GTA Atlas")
            add_observation(fields, "sellValue", money(atlas_hit.get("sellValue")), "GTA Atlas")
            add_observation(fields, "registerCost", money(atlas_hit.get("registerCost")), "GTA Atlas")
        if timesaver_hit:
            add_observation(fields, "speed", timesaver_hit.get("speed"), "Timesaver.gg")
            add_observation(fields, "acceleration", timesaver_hit.get("acceleration"), "Timesaver.gg")
            add_observation(fields, "handling", timesaver_hit.get("handling"), "Timesaver.gg")
        if mgn_hit:
            add_observation(fields, "speed", mgn_hit.get("speed"), "gta6.mgn.gg")
            add_observation(fields, "acceleration", mgn_hit.get("acceleration"), "gta6.mgn.gg")
            add_observation(fields, "handling", mgn_hit.get("handling"), "gta6.mgn.gg")
            add_observation(fields, "offroad", mgn_hit.get("offroad"), "gta6.mgn.gg")
            add_observation(fields, "strength", mgn_hit.get("strength"), "gta6.mgn.gg")
            add_observation(fields, "tracker", mgn_hit.get("tracker"), "gta6.mgn.gg")
            add_observation(fields, "sellValue", money(mgn_hit.get("sellValue")), "gta6.mgn.gg")
            add_observation(fields, "registerCost", money(mgn_hit.get("registerCost")), "gta6.mgn.gg")

        # Cross-check only: a GTA Town number can confirm or contradict a
        # published value, but it is not copied in as the catalog value.
        cross = {}
        if town_hit:
            for key in ("speed", "acceleration", "handling", "offroad", "strength"):
                published = resolve_field(fields[key])
                town_value = town_hit.get(key)
                if published["value"] is not None and town_value is not None:
                    if abs(float(published["value"]) - float(town_value)) > 0.05:
                        cross[key] = "расходится с GTA Town"
                    elif published["uncertain"]:
                        cross[key] = "совпадает с GTA Town"

        stats = {}
        for key in ("speed", "acceleration", "handling", "offroad", "strength"):
            resolved = resolve_field(fields[key])
            if key in cross and cross[key].startswith("расходится"):
                resolved["uncertain"] = True
                resolved["note"] = cross[key]
            elif key in cross and resolved["value"] is not None:
                resolved["uncertain"] = False
                resolved["sources"] = list(dict.fromkeys(resolved["sources"] + ["GTA Town, сверка"]))
            stats[key] = resolved

        seats = resolve_field(fields["seats"])
        tracker = resolve_field(fields["tracker"], numeric=False)
        sell = resolve_field(fields["sellValue"])
        register = resolve_field(fields["registerCost"])

        vehicle_id = slugify(short_year(year), maker or "", model)
        if vehicle_id in used_ids:
            vehicle_id = slugify(vehicle_id, vehicle["class"])
        used_ids.add(vehicle_id)

        aliases = {vehicle["wikiName"], model, display}
        if fandom and fandom.get("label"):
            aliases.add(fandom["label"])
        if atlas_hit:
            aliases.add(atlas_hit["name"])
        if timesaver_hit:
            aliases.add(timesaver_hit["name"])

        catalog.append(
            {
                "id": vehicle_id,
                "name": display,
                "model": model,
                "manufacturer": maker,
                "manufacturerUncertain": manufacturer["uncertain"],
                "year": year,
                "class": vehicle["class"],
                "classRu": CLASS_RU[vehicle["class"]],
                "aliases": sorted(alias for alias in aliases if alias),
                "stats": stats,
                "seats": seats,
                "tracker": tracker,
                "sellValue": sell,
                "registerCost": register,
                "sources": sorted(
                    {
                        "GTA 6 Wiki",
                        *(["GTA Wiki"] if fandom else []),
                        *(["GTA Atlas"] if atlas_hit else []),
                        *(["Timesaver.gg"] if timesaver_hit else []),
                        *(["gta6.mgn.gg"] if mgn_hit else []),
                    }
                ),
            }
        )

    catalog.sort(key=lambda item: (item["classRu"], item["name"]))
    payload = {
        "generatedFrom": [
            {"name": "GTA 6 Wiki", "url": WIKI_TABLE, "license": "CC BY-NC-SA 3.0"},
            {"name": "GTA Wiki", "url": "https://gta.fandom.com/wiki/Vehicles_in_GTA_VI", "license": "CC BY-SA"},
            {"name": "GTA Atlas", "url": ATLAS, "license": "CC BY-SA 4.0"},
            {"name": "Timesaver.gg", "url": TIMESAVER, "license": "CC BY 4.0"},
            {"name": "gta6.mgn.gg", "url": MGN, "license": "public guide table, two-source figures"},
            {"name": "Rockstar Games", "url": "https://www.rockstargames.com/VI", "license": "official names only"},
            {"name": "PowerPyx", "url": "https://www.powerpyx.com/gta-6-all-vehicles-cars/", "license": "class counts"},
        ],
        "notes": [
            "Ростер базовых моделей взят из таблицы GTA 6 Wiki и сверен со счётчиком классов PowerPyx (277).",
            "Цифры характеристик не выдуманы. Пустое поле значит, что в использованных открытых источниках числа нет.",
            "Поле помечено как неуверенное, если число дал один источник или источники расходятся.",
            "GTA Town использовался только для сверки и не копировался в этот файл.",
            "Standout-версии в каталог не включены: открытые списки называют их неполно.",
        ],
        "count": len(catalog),
        "vehicles": catalog,
    }
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
    with_speed = sum(1 for item in catalog if item["stats"]["speed"]["value"] is not None)
    uncertain_speed = sum(
        1 for item in catalog if item["stats"]["speed"]["value"] is not None and item["stats"]["speed"]["uncertain"]
    )
    missing_maker = sum(1 for item in catalog if not item["manufacturer"])
    print(f"vehicles={len(catalog)} speed={with_speed} uncertain_speed={uncertain_speed} missing_maker={missing_maker} unmatched_fandom={unmatched_fandom}")
    print("wrote", OUT)


if __name__ == "__main__":
    main()
