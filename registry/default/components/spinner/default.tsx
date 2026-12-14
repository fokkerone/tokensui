import {
  Item,
  ItemContent,
  ItemMedia,
  ItemTitle,
} from "@/registry/default/ui/item/base";
import { Spinner } from "@/registry/default/ui/spinner/base";

const SpinnerDemo = () => {
  return (
    <div className="flex w-full max-w-xs flex-col gap-4 rounded-4xl">
      <Item variant="muted" className="px-3 rounded-md">
        <ItemMedia>
          <Spinner />
        </ItemMedia>
        <ItemContent >
          <ItemTitle className="line-clamp-1">Processing payment...</ItemTitle>
        </ItemContent>
        <ItemContent className="flex-none justify-end">
          <span className="text-sm tabular-nums">$100.00</span>
        </ItemContent>
      </Item>
    </div>
  );
};

export default SpinnerDemo;
