import { describe, expect, it } from "vitest";
import { buildCharge } from "@/lib/velani.server";
import { upsellPrices } from "@/lib/upsells";

describe("upsells", () => {
  it("cobra os valores definidos para cada oferta", () => {
    expect(upsellPrices.upsell1?.amount).toBe(1756);
    expect(upsellPrices.upsell2?.amount).toBe(2534);
    expect(upsellPrices.upsell3?.amount).toBe(12700);
    expect(upsellPrices.upsell4?.amount).toBe(2534);
    expect(upsellPrices.upsell5?.amount).toBe(6700);
  });
  it("a cobrança usa o valor do servidor", () => {
    const customer = { customerName: "Ana Silva", email: "ana@example.com", phone: "11999999999", cpf: "52998224725" };
    const charge = buildCharge(customer, upsellPrices.upsell1!.amount);
    expect(charge.items[0]?.value).toBe(1756);
  });
});
