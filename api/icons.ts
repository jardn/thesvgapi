import type { VercelRequest, VercelResponse } from "@vercel/node";
import { getAllIcons } from "../icon";
import { searchIcons } from "../search";

export default function handler(
  request: VercelRequest,
  response: VercelResponse
) {
  // Get query and limit from parameters
  const { q, limit } = request.query;

  // Search query (defaults to empty string)
  const query = typeof q === "string" ? q : "";

  // Limit number (defaults to all)
  const limitCount =
    typeof limit === "string" ? parseInt(limit, 10) : undefined;

  // Retrieve all icon data
  const icons = getAllIcons();

  // Execute fuzzy search
  let results = searchIcons(icons, query);

  // Apply results limit if provided
  if (limitCount !== undefined && !isNaN(limitCount) && limitCount > 0) {
    results = results.slice(0, limitCount);
  }

  // Set Cache-Control headers for performance
  response.setHeader("Cache-Control", "s-maxage=86400, stale-while-revalidate");

  // Respond with JSON data
  return response.status(200).json(results);
}
