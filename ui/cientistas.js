// ui/cientistas.js — nomes dos cenários e dos robôs (plano 12-I, pedido do usuário em 04/12/2026).
// O cenário passa a ter o nome de um cientista no lugar do código de 6 letras. A semente do motor é o nome normalizado
// (sem acento, sem espaço, maiúsculo: "Santos Dumont" → "SANTOSDUMONT"); códigos antigos continuam valendo.
// Os 5 robôs de cada cenário levam nomes da mesma lista, sorteados pela semente, nunca o nome do próprio cenário.
// Só cientistas históricos, já falecidos. Arquivo público (vai para o site sem ofuscar): não tem nada secreto.
(function (raiz) {
  "use strict";
  const NOMES = [
    // eletricidade e magnetismo
    "Faraday", "Volta", "Ampère", "Tesla", "Maxwell", "Kirchhoff", "Joule", "Ohm", "Watt", "Coulomb", "Galvani", "Edison",
    "Franklin", "Hertz", "Henry", "Gauss", "Weber", "Siemens", "Kelvin", "Oersted", "Lenz", "Heaviside", "Steinmetz",
    "Westinghouse", "Marconi", "Bell", "Morse", "Wheatstone", "Seebeck", "Peltier", "Gilbert", "Gramme", "Pacinotti",
    "Ferraris", "Dobrovolsky", "Ferranti", "Swan", "Leclanché", "Planté", "Daniell", "Grove", "Kennelly", "Fortescue",
    "Blondel", "Stanley", "Clarke", "Ayrton", "Lodygin", "Fleming", "Lorentz", "Zeeman", "Hall", "Davy", "Cavendish",
    // física
    "Newton", "Galileu", "Kepler", "Copérnico", "Huygens", "Hooke", "Boyle", "Pascal", "Carnot", "Clausius", "Boltzmann",
    "Gibbs", "Planck", "Einstein", "Bohr", "Curie", "Rutherford", "Heisenberg", "Schrödinger", "Dirac", "Pauli", "Fermi",
    "Feynman", "Thomson", "Millikan", "Compton", "Raman", "Bose", "Chandrasekhar", "Meitner", "Hahn", "Born", "Sommerfeld",
    "Röntgen", "Becquerel", "Michelson", "Doppler", "Mach", "Fresnel", "Young", "Snell", "Fraunhofer", "Goeppert", "Wu",
    "Leavitt", "Cannon", "Lamarr", "Shockley", "Bardeen", "Brattain", "Kilby", "Noyce",
    // máquinas, fluidos e energia
    "Rankine", "Diesel", "Otto", "Stirling", "Darcy", "Navier", "Stokes", "Reynolds", "Prandtl", "Kármán", "Pelton",
    "Kaplan", "Francis", "Parsons", "Laval", "Bernoulli", "Torricelli", "Arquimedes",
    // química
    "Bunsen", "Avogadro", "Dalton", "Lavoisier", "Mendeleiev", "Arrhenius", "Nernst", "Haber", "Pasteur", "Priestley",
    "Hodgkin", "Somerville",
    // matemática e computação
    "Euler", "Laplace", "Lagrange", "Fourier", "Descartes", "Fermat", "Leibniz", "Noether", "Lovelace", "Turing", "Shannon",
    "Neumann", "Hilbert", "Riemann", "Cantor", "Poincaré", "Cauchy", "Galois", "Abel", "Ramanujan", "Hamilton", "Euclides",
    "Pitágoras", "Tales", "Hipátia", "Eratóstenes", "Ptolomeu", "Fibonacci", "Napier", "Brahe", "Hopper", "Babbage", "Boole",
    "Markov", "Kolmogorov", "Lyapunov", "Chebyshev", "Germain", "Kovalevskaya", "Wiener", "Bellman", "Dantzig", "Kalman",
    "Johnson",
    // economia e finanças
    "Bayes", "Pareto", "Walras", "Cournot", "Keynes", "Samuelson", "Arrow", "Markowitz", "Coase", "Hotelling", "Ramsey",
    "Bachelier", "Kantorovich", "Leontief", "Nash", "Morgenstern",
    // ciência no Brasil
    "Santos Dumont", "Landell de Moura", "Oswaldo Cruz", "Carlos Chagas", "Vital Brazil", "César Lattes", "Schenberg",
    "Leite Lopes", "Bartolomeu de Gusmão", "Döbereiner", "Bertha Lutz", "Adolpho Lutz", "Nise da Silveira",
    "Graziela Barroso", "Frota-Pessoa", "Nachbin", "Amoroso Costa", "Gottlieb", "Ab'Sáber", "Milton Santos",
    "Celso Furtado", "Gomes de Souza", "Theodoro Ramos",
  ];
  const normalizar = (s) => String(s || "").normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^A-Za-z0-9]/g, "").toUpperCase();
  const PORCHAVE = {};
  for (const n of NOMES) PORCHAVE[normalizar(n)] = n;
  // hash FNV-1a de 32 bits: o mesmo cenário dá sempre os mesmos robôs
  function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; }
  const CENARIO = {
    NOMES,
    normalizar,
    // semente do motor a partir do que o jogador digitou (nome de cientista ou código antigo)
    semente: (texto) => normalizar(texto),
    // nome para mostrar: "Faraday" para FARADAY; código antigo fica como está
    nome: (sem) => PORCHAVE[normalizar(sem)] || String(sem || ""),
    eCientista: (sem) => !!PORCHAVE[normalizar(sem)],
    sortear: () => NOMES[Math.floor(Math.random() * NOMES.length)],
    // nomes dos 5 robôs do cenário (sem repetir e nunca o nome do próprio cenário)
    robos(sem, n) {
      const k = normalizar(sem), lista = NOMES.filter((x) => normalizar(x) !== k), saida = [];
      let h = hash("robos|" + k);
      while (saida.length < (n || 5)) { h = Math.imul(h ^ (h >>> 15), 2246822507) >>> 0; h = (h ^ (h >>> 13)) >>> 0; const x = lista[h % lista.length]; if (saida.indexOf(x) < 0) saida.push(x); }
      return saida.map((x) => "Robô " + x);
    },
  };
  raiz.ACE_CENARIO = CENARIO;
})(typeof window !== "undefined" ? window : globalThis);
