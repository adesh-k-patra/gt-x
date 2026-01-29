import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function ApiDocumentation() {
  const processPaymentExample = `// POST /api/payments/process
{
  "amount": 19.99,
  "currency": "USD",
  "payment_method": "wallet",
  "item_id": "premium_skin_pack",
  "player_id": "player_12345"
}

// Response
{
  "status": "success",
  "transaction_id": "txn_abc123",
  "balance_remaining": 2827.93
}`;

  const developerPayoutExample = `// POST /api/payouts/create
{
  "recipient_id": "dev_studio_456",
  "amount": 1250.00,
  "currency": "USD",
  "description": "Monthly revenue share",
  "payout_method": "bank_transfer"
}

// Response
{
  "status": "pending",
  "payout_id": "payout_xyz789",
  "estimated_arrival": "2024-03-15"
}`;

  return (
    <Card className="mt-8 bg-game-card border-gray-700">
      <CardHeader>
        <CardTitle className="text-xl font-bold text-white">API Integration Examples</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Process Payment</h3>
            <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
              <pre className="text-sm text-gray-300">
                <code>{processPaymentExample}</code>
              </pre>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Developer Payout</h3>
            <div className="bg-gray-900 rounded-lg p-4 overflow-x-auto">
              <pre className="text-sm text-gray-300">
                <code>{developerPayoutExample}</code>
              </pre>
            </div>
          </div>
        </div>

        <div className="mt-6 flex space-x-4">
          <Button className="bg-neon-blue hover:bg-blue-400 text-game-dark font-semibold">
            View Full Documentation
          </Button>
          <Button
            variant="outline"
            className="bg-game-accent hover:bg-game-accent/80 text-white font-semibold border-gray-600"
          >
            Download SDK
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
