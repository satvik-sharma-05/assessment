import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();

app.use(
  cors({
    origin: "*",
  })
);

app.use(express.json());

const client = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1",
  apiKey: process.env.OPENROUTER_API_KEY,
});

const products = [
  // Phones
  {
    name: "iPhone 13",
    price: 700,
    category: "phone",
  },
  {
    name: "Samsung Galaxy S21",
    price: 450,
    category: "phone",
  },
  {
    name: "Google Pixel 7",
    price: 600,
    category: "phone",
  },
  {
    name: "OnePlus 11R",
    price: 500,
    category: "phone",
  },
  {
    name: "Nothing Phone 2",
    price: 550,
    category: "phone",
  },
  {
    name: "Realme GT Neo",
    price: 350,
    category: "phone",
  },

  // Laptops
  {
    name: "MacBook Air",
    price: 999,
    category: "laptop",
  },
  {
    name: "Dell Inspiron",
    price: 650,
    category: "laptop",
  },
  {
    name: "HP Pavilion",
    price: 720,
    category: "laptop",
  },
  {
    name: "Lenovo IdeaPad",
    price: 580,
    category: "laptop",
  },
  {
    name: "ASUS ROG Strix",
    price: 1200,
    category: "gaming laptop",
  },
  {
    name: "Acer Aspire 7",
    price: 800,
    category: "laptop",
  },

  // Headphones
  {
    name: "Boat Headphones",
    price: 80,
    category: "headphones",
  },
  {
    name: "Sony WH-1000XM5",
    price: 350,
    category: "headphones",
  },
  {
    name: "AirPods Pro",
    price: 250,
    category: "earbuds",
  },
  {
    name: "JBL Tune 760NC",
    price: 120,
    category: "headphones",
  },

  // Smartwatches
  {
    name: "Apple Watch Series 9",
    price: 450,
    category: "smartwatch",
  },
  {
    name: "Samsung Galaxy Watch 6",
    price: 300,
    category: "smartwatch",
  },
  {
    name: "Noise ColorFit Pro",
    price: 90,
    category: "smartwatch",
  },

  // Tablets
  {
    name: "iPad Air",
    price: 750,
    category: "tablet",
  },
  {
    name: "Samsung Galaxy Tab S9",
    price: 680,
    category: "tablet",
  },

  // Gaming
  {
    name: "PlayStation 5",
    price: 500,
    category: "gaming console",
  },
  {
    name: "Xbox Series X",
    price: 550,
    category: "gaming console",
  },

  // Cameras
  {
    name: "Canon EOS R50",
    price: 850,
    category: "camera",
  },
  {
    name: "Sony Alpha ZV-E10",
    price: 900,
    category: "camera",
  },
];

app.post("/recommend", async (req, res) => {
  try {
    const { prompt } = req.body;

    const completion = await client.chat.completions.create({
      model: "openai/gpt-3.5-turbo",

      max_tokens: 200,

      messages: [
        {
          role: "system",
          content: `
Recommend matching products ONLY from the given list.
Include:
- Product Name
- Price
- Category
- Short reason
Return ALL matching products.
          `,
        },

        {
          role: "user",
          content: `
Products:
${JSON.stringify(products)}

User Request:
${prompt}
          `,
        },
      ],
    });

    res.json({
      result: completion.choices[0].message.content,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      error: "Something went wrong",
    });
  }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)
);