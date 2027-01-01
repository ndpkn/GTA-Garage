import { handleApi } from "../server/router.mjs";

export default {
  fetch(request) {
    return handleApi(request);
  },
};

export function GET(request) {
  return handleApi(request);
}

export function POST(request) {
  return handleApi(request);
}

export function PUT(request) {
  return handleApi(request);
}

export function PATCH(request) {
  return handleApi(request);
}

export function DELETE(request) {
  return handleApi(request);
}
