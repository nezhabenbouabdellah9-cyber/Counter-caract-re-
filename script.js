function analyserEtAfficher() {
  // recupere:
  let texteInput = document.getElementById("texteSaisi");
  let checkboxEspaces = document.getElementById("exclureEspaces");
  let texte = texteInput.value;
  let sansEspaces = checkboxEspaces.checked;

  // length, mots, phrases
  let nbCaracteres = sansEspaces ? texte.replace(/\s/g, "").length : texte.length;
  let nbMots = texte.trim().split(/\s+/).filter(mot => mot !== "").length;
  let nbPhrases = texte.split(/[.!?]/).filter(p => p.trim() !== "").length;

  // fqce lettre:
  let freq = {};
  texte.toUpperCase().split("").forEach(ch => {
    if (ch >= "A" && ch <= "Z") {
      freq[ch] = (freq[ch] || 0) + 1;
    }
  });

  // aff resultat
  document.getElementById("nbCaracteres").textContent = nbCaracteres;
  document.getElementById("nbMots").textContent = nbMots;
  document.getElementById("nbPhrases").textContent = nbPhrases;

  let listeHTML = "";
  for (let lettre in freq) {
    listeHTML += `<li>${lettre}: ${freq[lettre]}</li>`;
  }
  document.getElementById("listeLettres").innerHTML = listeHTML;
}

// evenement
document.getElementById("texteSaisi").addEventListener("input", () => {
  analyserEtAfficher();
});
document.getElementById("exclureEspaces").addEventListener("change", () => {
  analyserEtAfficher();
});