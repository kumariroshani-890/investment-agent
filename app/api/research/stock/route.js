import axios from "axios";
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
const company = searchParams.get("company");

if (!company) {
  return Response.json(
    { error: "Company name is required" },
    { status: 400 }
  );
}
const searchUrl =
  `https://www.alphavantage.co/query?function=SYMBOL_SEARCH&keywords=${encodeURIComponent(company)}&apikey=${process.env.ALPHA_VANTAGE_KEY}`;

const searchResponse = await axios.get(searchUrl);

const matches = searchResponse.data.bestMatches;

if (!matches || matches.length === 0) {
  return Response.json({
    success: false,
    error: "Company not found",
  });
}

const symbol = matches[0]["1. symbol"];
const quoteUrl =
  `https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=${symbol}&apikey=${process.env.ALPHA_VANTAGE_KEY}`;

const quoteResponse = await axios.get(quoteUrl);

const quote = quoteResponse.data["Global Quote"];

if (!quote) {
  return Response.json({
    success: false,
    error: "Stock data unavailable",
  });
}
return Response.json({
  success: true,
  company,
  symbol,
  price: quote["05. price"],
  change: quote["10. change percent"],
  marketCap: "N/A",
  sector: "N/A",
  exchange: matches[0]["4. region"],
});

  } catch (error) {
    return Response.json(
      {
        success: false,
        error: error.message,
      },
      { status: 500 }
    );
  }
}