import { forwardRef, type AnchorHTMLAttributes, type ReactNode } from "react";
import { CHECKOUT_URL, IS_CHECKOUT_PLACEHOLDER } from "@/config";
import { useToast } from "@/context/ToastContext";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { children: ReactNode };

/** Todos os botões de compra passam por aqui (URL central em src/config.ts). */
const CheckoutLink = forwardRef<HTMLAnchorElement, Props>(function CheckoutLink({ children, onClick, ...rest }, ref) {
  const { showToast } = useToast();
  return (
    <a
      {...rest}
      ref={ref}
      href={CHECKOUT_URL}
      data-checkout-url={IS_CHECKOUT_PLACEHOLDER ? "" : CHECKOUT_URL}
      onClick={(e) => {
        onClick?.(e);
        if (IS_CHECKOUT_PLACEHOLDER) {
          e.preventDefault();
          showToast("Prévia: link do checkout Cakto será inserido em breve");
        }
      }}
    >
      {children}
    </a>
  );
});

export default CheckoutLink;
