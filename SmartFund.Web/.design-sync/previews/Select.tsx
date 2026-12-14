import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

export function CategoryPicker() {
  return (
    <Select defaultValue="transport">
      <SelectTrigger className="w-[220px]">
        <SelectValue placeholder="Select category" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Expense categories</SelectLabel>
          <SelectItem value="food">Food</SelectItem>
          <SelectItem value="transport">Transport</SelectItem>
          <SelectItem value="bills">Bills</SelectItem>
          <SelectItem value="shopping">Shopping</SelectItem>
          <SelectItem value="income">Income</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

export function WalletPicker() {
  return (
    <Select defaultValue="gtbank">
      <SelectTrigger size="sm" className="w-[200px]">
        <SelectValue placeholder="Select wallet" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Wallets</SelectLabel>
          <SelectItem value="gtbank">GTBank · ****4821</SelectItem>
          <SelectItem value="kuda">Kuda · ****1190</SelectItem>
          <SelectItem value="cash">Cash wallet</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

export function Placeholder() {
  return (
    <Select>
      <SelectTrigger className="w-[220px]">
        <SelectValue placeholder="Choose a savings goal" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectItem value="rent">Rent fund</SelectItem>
          <SelectItem value="school">School fees</SelectItem>
          <SelectItem value="emergency">Emergency fund</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}
