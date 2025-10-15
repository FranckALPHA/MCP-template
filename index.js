import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";

// Crée une instance de serveur MCP personnalisable
const server = new McpServer({
  name: "custom-server",  // À personnaliser : nom de ton serveur
  version: "1.0.0",
  capabilities: {
    resources: {},  // À étendre si besoin de ressources
    tools: {},      // À étendre avec tes outils
  },
});

/**
 * Fonction d'exemple pour un outil personnalisé.
 * Ici, un outil simple de calculatrice.
 * Tu peux remplacer ou ajouter d'autres outils selon tes besoins.
 */
server.tool(
  "calculate",
  "Effectue un calcul mathématique simple",
  {
    operation: z.enum(["add", "subtract", "multiply", "divide"]).describe("Type d'opération"),
    a: z.number().describe("Premier nombre"),
    b: z.number().describe("Deuxième nombre"),
  },
  async ({ operation, a, b }) => {
    let result;
    switch (operation) {
      case "add":
        result = a + b;
        break;
      case "subtract":
        result = a - b;
        break;
      case "multiply":
        result = a * b;
        break;
      case "divide":
        if (b === 0) {
          return {
            content: [
              {
                type: "text",
                text: "Erreur : Division par zéro",
              },
            ],
          };
        }
        result = a / b;
        break;
      default:
        return {
          content: [
            {
              type: "text",
              text: "Opération non reconnue",
            },
          ],
        };
    }

    return {
      content: [
        {
          type: "text",
          text: `Résultat de ${operation} : ${result}`,
        },
      ],
    };
  },
);

/**
 * Autre outil d'exemple : Recherche simple.
 * Tu peux le modifier pour intégrer une API réelle ou une logique métier.
 */
server.tool(
  "search_info",
  "Recherche d'informations basiques",
  {
    query: z.string().describe("Terme de recherche"),
  },
  async ({ query }) => {
    // Ici, une simulation simple. Remplace par une vraie logique (ex. : appel API).
    const mockResults = [
      `Résultat fictif 1 pour "${query}"`,
      `Résultat fictif 2 pour "${query}"`,
    ];

    return {
      content: [
        {
          type: "text",
          text: `Résultats pour "${query}" : \n- ${mockResults.join("\n- ")}`,
        },
      ],
    };
  },
);

/**
 * Fonction principale pour démarrer le serveur.
 * Ne modifie pas cette partie sauf si tu changes le transport.
 */
async function main() {
  const transport = new StdioServerTransport();
  await server.connect(transport);
  console.error("Serveur MCP personnalisable démarré sur stdio");
}

main().catch((error) => {
  console.error("Erreur fatale :", error);
  process.exit(1);
});
