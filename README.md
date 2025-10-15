"# Serveur MCP Personnalisable

Ce projet est un serveur MCP (Model Context Protocol) de base que tu peux personnaliser pour tes besoins, comme l'e-commerce ou d'autres applications.

## Fonctionnalités Actuelles

- **Outil `calculate`** : Effectue des opérations mathématiques simples (addition, soustraction, multiplication, division).
- **Outil `search_info`** : Recherche d'informations basiques (simulation ; à remplacer par une vraie logique).

## Comment Personnaliser

1. **Modifier le nom du serveur** :
   - Change `name` dans `index.js` (ligne 7) pour refléter ton projet.

2. **Ajouter des outils** :
   - Utilise `server.tool()` pour définir de nouveaux outils.
   - Exemple : Ajoute un outil pour gérer des produits e-commerce.
   - Structure générale :
     ```javascript
     server.tool(
       "nom_outil",
       "Description de l'outil",
       {
         param1: z.string().describe("Description"),
         param2: z.number().describe("Description"),
       },
       async ({ param1, param2 }) => {
         // Logique ici
         return { content: [{ type: "text", text: "Résultat" }] };
       },
     );
     ```

3. **Intégrer des APIs** :
   - Dans les outils, utilise `fetch` ou d'autres libs pour appeler des services externes.
   - Ex. : Pour e-commerce, intègre une API de produits.

## Démarrage

- Installe les dépendances : `npm install`
- Lance le serveur : `npm start`

Le serveur s'exécute via stdio, prêt pour intégration avec des clients MCP." 
