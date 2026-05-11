// vetor de usuário
const usuarios = [
  {
    id: 1,
    nome: "João Silva",
    email: "joao@email.com",
    senha: "123456",
    expirado: false
  },
  {
    id: 2,
    nome: "Maria Oliveira",
    email: "maria@email.com",
    senha: "abcdef",
    expirado: true
  },
  {
    id: 3,
    nome: "Carlos Souza",
    email: "carlos@email.com",
    senha: "senha789",
    expirado: false
  }
];

export function realizarLogin(email, senha) {
  const usuario = usuarios.find(u => u.email === email);

  if (!usuario) return "Credenciais incorretas";
  if (usuario.senha !== senha) return "Credenciais incorretas";
  if (usuario.expirado) return "Credenciais expiradas";

  return "Login realizado com sucesso";
}