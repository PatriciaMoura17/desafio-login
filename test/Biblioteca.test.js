import assert from "node:assert";
import { realizarLogin } from "../src/Biblioteca.js";

describe("Testes de Login", () => {

  it("1) Sucesso", () => {
    assert.strictEqual(
      realizarLogin("joao@email.com", "123456"),
      "Login realizado com sucesso"
    );
  });

  it("2) Expirada", () => {
    assert.strictEqual(
      realizarLogin("maria@email.com", "abcdef"),
      "Credenciais expiradas"
    );
  });

  it("3) Não encontrado", () => {
    assert.strictEqual(
      realizarLogin("x@email.com", "123"),
      "Credenciais incorretas"
    );
  });

  it("4) Senha errada", () => {
    assert.strictEqual(
      realizarLogin("carlos@email.com", "errada"),
      "Credenciais incorretas"
    );
  });

});