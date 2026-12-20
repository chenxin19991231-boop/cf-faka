import type { PaymentDriver } from "./types";
import { DEFAULT_QR_IMAGE } from "./manual-qr";

/**
 * 个人收款码 + 店主手动确认付款。
 * 买家扫码付款后点「我已付款」，订单进入待确认（confirming）状态，
 * 店主在后台核对到账后点「确认收款」才转为待发货，不会自动发货。
 */
export const manual: PaymentDriver = {
  id: "manual",
  name: "个人收款码（手动确认）",
  fields: [
    {
      key: "qr_image",
      label: "收款码图片",
      placeholder: "图片 URL，留空使用默认微信收款码",
      help: "可上传图片后填入返回的地址，或填任意图片链接；留空则使用内置的默认微信收款码。",
    },
    {
      key: "instructions",
      label: "付款提示文字",
      type: "textarea",
      placeholder: "例如：请扫码支付，付款备注填写订单号，付完点「我已付款」",
      help: "展示在收款码下方；留空使用默认提示。",
    },
  ],
  async create(cfg, ctx) {
    return {
      type: "manual",
      qr_image: (cfg.qr_image || "").trim() || DEFAULT_QR_IMAGE,
      instructions:
        (cfg.instructions || "").trim() ||
        "请扫码支付上方金额，付款备注请填写订单号；付完后点「我已付款」，店主核对到账后发货。",
      amount: ctx.amount,
      order_no: ctx.orderNo,
    };
  },
};
