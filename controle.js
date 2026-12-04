function verif() {
  //programme principal
  cin = document.getElementById("cin").value;
  n = document.getElementById("n").value;
  p = document.getElementById("p").value;
  t = document.getElementById("t").value;
  a = document.getElementById("a").selectedIndex;
  pr = document.getElementById("pr").value;
  if (!(((cin.length == 8 && cin[0] == "0") || cin[0] == "1") && num(cin))) {
    alert("Cin invalide ! ");
    return false;
  }
  if (!(n.length >= 3 && n.length <= 30 && alpha(n))) {
    alert("Nom invalide ! ");
    return false;
  }
  if (!(p.length >= 3 && p.length <= 30 && alpha(p))) {
    alert("Prenom invalide ! ");
    return false;
  }
  if (!(t.length == 8 && t[0] != "0" && num(t))) {
    alert("Numero de téléphone invalide ! ");
    return false;
  }
  if (a == 0) {
    alert("Sélection obligatoire d'un article ! ");
    return false;
  }
  if (!(pr > 0)) {
    alert("Prix invalide ! ");
    return false;
  }
}

function num(ch) {
  i = 0;
  while (i < ch.length && ch[i] >= "0" && ch[i] <= "9") i = i + 1;
  return i == ch.length;
}
function alpha(ch) {
  i = 0;
  ch = ch.toUpperCase();
  while (i < ch.length && ch[i] >= "A" && ch[i] <= "Z") i = i + 1;
  return i == ch.length;
}

function Espace(ch) {
  ch = ch.trim();
  ch = ch.replace("  ", " ");
  ch = ch + " ";
  chc = "";
  while (ch != "") {
    m = ch.substring(0, ch.indexOf(" ")); //sous-chaine pour obtenir un mot
    chc = chc + m.charAt(0).toUpperCase() + m.substring(1, m.length) + " ";
    ch = ch.substring(ch.indexOf(" ") + 1, ch.length); // effacer
  }
  return chc;
}