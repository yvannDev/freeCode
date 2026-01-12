document.getElementById("inscription").addEventListener("submit", function(e) {
    e.preventDefault();

   // var erreur;
    var prenom = document.getelementbyid("prenom");
    var email = document.getelementbyid("email");
    var mdp = document.getelementbyid("mdp"); //

    if (!prenom.value) {
        erreur = "veuillez renseigner un prenom";
      }
     
      if (!email.value) {
        erreur = "veuillez renseigner un email";	
    }
    
  if (!mdp.value) {
        erreur = "veuillez renseigner un mdp";	
    }
    if (erreur) {
        e.preventDefault();
        document.getElementById("erreur").innerHTML = erreur;
        return false;
    }else {
         alert('formulaire envoyer !');
    }


 });