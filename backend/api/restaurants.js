export default async function handler(req, res) {
    if (req.method === 'POST') {
        try {
            const { biometric_data } = req.body;
            
            // Simulate restaurant matching based on biometric data
            const restaurants = [
                {
                    id: 1,
                    name: "The Zen Garden",
                    match_score: 92,
                    reason: "High magnesium foods for stress relief",
                    price: "$$",
                    rating: 4.5
                },
                {
                    id: 2,
                    name: "Energy Boost Cafe", 
                    match_score: 87,
                    reason: "Protein-rich meals for energy",
                    price: "$",
                    rating: 4.3
                }
            ];

            res.status(200).json({
                success: true,
                data: restaurants
            });
        } catch (error) {
            res.status(500).json({
                success: false,
                error: 'Failed to fetch restaurants'
            });
        }
    } else {
        res.status(405).json({ error: 'Method not allowed' });
    }
}