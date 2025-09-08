document.getElementById("contactForm").addEventListener("submit", function(e) {
  e.preventDefault();
  let prenom = document.getElementById("prenom").value;
  let nom = document.getElementById("nom").value;
  let sujet = document.getElementById("sujet").value;
  let message = document.getElementById("message").value;

  if(prenom && nom && sujet && message) {
    alert("Merci " + prenom + " " + nom + "! Votre message a été envoyé.");
    document.getElementById("contactForm").reset();
  } else {
    alert("Veuillez remplir tous les champs.");
  }
});
