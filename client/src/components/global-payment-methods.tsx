import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { CreditCard, Smartphone } from "lucide-react";
import { SiVisa, SiPaypal, SiAlipay } from "react-icons/si";

export default function GlobalPaymentMethods() {
  const paymentMethods = [
    {
      icon: SiVisa,
      name: "Credit Cards",
      coverage: "200+ Countries",
      color: "neon-blue",
    },
    {
      icon: SiPaypal,
      name: "PayPal",
      coverage: "Global",
      color: "neon-blue",
    },
    {
      icon: SiAlipay,
      name: "Alipay",
      coverage: "Asia Pacific",
      color: "neon-blue",
    },
    {
      icon: Smartphone,
      name: "Mobile Wallets",
      coverage: "50+ Options",
      color: "neon-blue",
    },
  ];

  return (
    <Card className="bg-game-card border-gray-700">
      <CardHeader>
        <CardTitle className="text-xl font-bold text-white">Global Payment Methods</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {paymentMethods.map((method, index) => (
          <div key={index} className="flex items-center justify-between p-3 bg-game-accent/30 rounded-lg">
            <div className="flex items-center space-x-3">
              <method.icon className={`text-2xl ${method.color}`} />
              <span className="text-white">{method.name}</span>
            </div>
            <span className="neon-green text-sm">{method.coverage}</span>
          </div>
        ))}

        <div className="pt-4 border-t border-gray-700">
          <Button
            variant="outline"
            className="w-full bg-purple-500/20 hover:bg-purple-500/30 text-black font-semibold border-purple-500/50"
            style={{ color: '#000000' }}
          >
            <span className="text-black">View All Payment Methods</span>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
