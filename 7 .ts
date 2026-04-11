function salom(qiymat: unknown) {
  if (typeof qiymat === "string" || typeof qiymat === "number" || typeof qiymat === "boolean") {
    return qiymat;
  }
}