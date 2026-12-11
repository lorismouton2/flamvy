# Avis après achat

Le catalogue FLAMVY ne gère pas de commandes. Remets un code privé à l’acheteur après avoir vérifié son achat. Chaque code permet de publier un avis sur le modèle acheté, commun à ses cinq coloris. Les avis publics affichent la note et le commentaire sans nom ni adresse e-mail.

1. Ouvre la fiche correspondante sur le site une première fois pour que le Worker crée les tables d’avis.
2. Repère le modèle dans `index.html`. La clé combine `cat` et la collection `homme`, `femme` ou `accessoires`. Par exemple `0-homme` correspond au T-shirt manches courtes homme.
3. Lance `node scripts/code-avis.mjs 0-homme` dans le dépôt. Exécute la ligne SQL affichée dans la console Cloudflare D1 de la base `flamvy-waitlist`. Remets le code affiché à l’acheteur en privé.

Pour retirer un commentaire, identifie son `id` dans `product_reviews` et exécute `UPDATE product_reviews SET hidden = 1, comment = NULL WHERE id = 123;` avec le bon identifiant. Le code associé reste consommé.
