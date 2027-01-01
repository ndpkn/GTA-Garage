export default function GaragePage({ cars, profile }) {
  return (
    <section className="stack">
      <div className="hero-card">
        <p className="eyebrow">{profile.signedIn ? `Гараж ${profile.name}` : "Локальный гараж"}</p>
        <h2>{cars.length ? `${cars.length} в коллекции` : "Пока пусто"}</h2>
        <p>
          Сфотографируйте машину на экране. Если на кадре видно название модели, приложение найдёт её
          в каталоге GTA 6 и предложит добавить в гараж.
        </p>
        <a className="primary-btn" href="#/scan">
          Сканировать экран
        </a>
      </div>

      {cars.length === 0 ? (
        <p className="empty">Добавьте первую машину сканом или из каталога.</p>
      ) : (
        <ul className="car-list">
          {cars.map((car) => (
            <li key={car.id}>
              <a className="car-card" href={`#/car/${encodeURIComponent(car.id)}`}>
                <span className="car-class">{car.classRu}</span>
                <strong>{car.nickname || car.name}</strong>
                <span>
                  {car.name}
                  {car.plate ? ` · ${car.plate}` : ""}
                </span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
