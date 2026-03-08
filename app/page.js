import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";

// NOTE: This version is structured so real APIs can easily be connected
// eBay Sold Listings API
// OpenAI Vision (label detection)
// Future SaaS inventory database

export default function ResellerPostMakerApp() {
  const [form, setForm] = useState({
    title: "",
    brand: "",
    size: "",
    condition: "",
    color: "",
    category: "",
    flaws: "",
    cost: "",
    platform: "Depop",
  });

  const [images, setImages] = useState([]);
  const [estimatedValue, setEstimatedValue] = useState(null);
  const [profitData, setProfitData] = useState(null);
  const [generatedPost, setGeneratedPost] = useState("");
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleImageUpload = (e) => {
    const files = Array.from(e.target.files);
    const previews = files.map((file) => URL.createObjectURL(file));
    setImages(previews);
  };

  // AI LABEL DETECTION (placeholder for OpenAI Vision)
  const detectBrandFromImages = async () => {
    if (!images.length) return;

    setLoading(true);

    // Placeholder result
    const detectedBrand = "Detected Brand (Vision AI)";

    setForm((prev) => ({ ...prev, brand: prev.brand || detectedBrand }));

    setLoading(false);
  };

  // eBay SOLD COMPS API STRUCTURE
  const fetchSoldComparables = async () => {
    setLoading(true);

    try {
      // Example search query
      const searchQuery = `${form.brand} ${form.title}`;

      // Placeholder simulated response
      const prices = [25, 32, 40, 45, 38];

      const low = Math.min(...prices);
      const high = Math.max(...prices);
      const avg = Math.round(prices.reduce((a, b) => a + b) / prices.length);

      setEstimatedValue({ low, avg, high });
    } catch (err) {
      console.error(err);
    }

    setLoading(false);
  };

  // PROFIT CALCULATOR
  const calculateProfit = () => {
    if (!estimatedValue) return;

    const listPrice = estimatedValue.high;

    let feeRate = 0.1;

    if (form.platform.toLowerCase().includes("depop")) feeRate = 0.1;
    if (form.platform.toLowerCase().includes("poshmark")) feeRate = 0.2;
    if (form.platform.toLowerCase().includes("ebay")) feeRate = 0.13;

    const fees = listPrice * feeRate;
    const net = listPrice - fees;
    const profit = net - Number(form.cost || 0);

    setProfitData({ listPrice, fees, net, profit });
  };

  // GENERATE SEO LISTING
  const generatePost = () => {
    const price = estimatedValue ? `$${estimatedValue.high}` : "TBD";

    const caption = `✨ ${form.brand} ${form.title} ✨\n\n` +
      `📌 Brand: ${form.brand}\n` +
      `📏 Size: ${form.size}\n` +
      `🎨 Color: ${form.color}\n` +
      `📂 Category: ${form.category}\n` +
      `🧼 Condition: ${form.condition}\n\n` +
      (form.flaws ? `Flaws: ${form.flaws}\n\n` : "") +
      `💰 Listed at: ${price}\n` +
      `📦 Ships fast | Open to offers | Bundle deals available\n` +
      `\n#reseller #depop #streetwear #vintage`;

    setGeneratedPost(caption);
  };

  // ADD ITEM TO INVENTORY DASHBOARD
  const addToInventory = () => {
    const newItem = {
      title: form.title,
      brand: form.brand,
      price: estimatedValue?.high || "",
      cost: form.cost,
      profit: profitData?.profit || "",
    };

    setInventory([...inventory, newItem]);
  };

  const totalProfit = inventory.reduce((sum, item) => sum + Number(item.profit || 0), 0);

  return (
    <div className="min-h-screen bg-gray-100 p-6 grid place-items-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-5xl"
      >
        <Card className="rounded-2xl shadow-xl">
          <CardContent className="p-6 space-y-4">
            <h1 className="text-2xl font-bold">AI Reseller Pro</h1>

            <div className="grid grid-cols-2 gap-4">
              <Input name="title" placeholder="Item Title" onChange={handleChange} />
              <Input name="brand" placeholder="Brand" onChange={handleChange} />
              <Input name="size" placeholder="Size" onChange={handleChange} />
              <Input name="color" placeholder="Color" onChange={handleChange} />
              <Input name="category" placeholder="Category" onChange={handleChange} />
              <Input name="condition" placeholder="Condition" onChange={handleChange} />
              <Input name="cost" placeholder="Your Cost ($)" type="number" onChange={handleChange} />
              <Input name="platform" placeholder="Platform (Depop / Poshmark / eBay)" onChange={handleChange} />
            </div>

            <Textarea name="flaws" placeholder="Flaws" onChange={handleChange} />

            <Input type="file" multiple accept="image/*" onChange={handleImageUpload} />

            <Button onClick={detectBrandFromImages} className="w-full rounded-2xl">
              Detect Brand From Label (AI Vision)
            </Button>

            <Button onClick={fetchSoldComparables} className="w-full rounded-2xl">
              Pull Market Prices (eBay Sold Listings)
            </Button>

            {loading && <p>Analyzing item...</p>}

            {estimatedValue && (
              <div className="p-4 bg-gray-50 rounded-2xl">
                <p>Low Market: ${estimatedValue.low}</p>
                <p>Average: ${estimatedValue.avg}</p>
                <p>High Listing Price: ${estimatedValue.high}</p>
              </div>
            )}

            <Button onClick={calculateProfit} className="w-full rounded-2xl">
              Calculate Profit
            </Button>

            {profitData && (
              <div className="p-4 bg-gray-100 rounded-2xl">
                <p>List Price: ${profitData.listPrice}</p>
                <p>Fees: ${profitData.fees.toFixed(2)}</p>
                <p>Net: ${profitData.net.toFixed(2)}</p>
                <p className="font-bold">Profit: ${profitData.profit.toFixed(2)}</p>
              </div>
            )}

            <Button onClick={generatePost} className="w-full rounded-2xl">
              Generate Listing
            </Button>

            {generatedPost && (
              <Textarea value={generatedPost} readOnly rows={8} />
            )}

            <Button onClick={addToInventory} className="w-full rounded-2xl">
              Add To Inventory Tracker
            </Button>

            {inventory.length > 0 && (
              <div className="p-4 bg-white rounded-2xl shadow-inner">
                <h2 className="font-bold mb-2">Inventory Dashboard</h2>

                {inventory.map((item, i) => (
                  <div key={i} className="flex justify-between text-sm border-b py-1">
                    <span>{item.brand} {item.title}</span>
                    <span>${item.profit}</span>
                  </div>
                ))}

                <p className="mt-3 font-bold">Total Profit: ${totalProfit.toFixed(2)}</p>
              </div>
            )}

          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
