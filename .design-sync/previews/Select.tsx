import {
  Label,
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from 'smartfund-web';

export const OpenWalletPicker = () => (
  <div className="flex w-64 flex-col gap-2">
    <Label htmlFor="sel-wallet">Source wallet</Label>
    <Select open defaultValue="gtbank-current">
      <SelectTrigger id="sel-wallet" className="w-full">
        <SelectValue placeholder="Choose a wallet" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectLabel>Personal wallets</SelectLabel>
          <SelectItem value="gtbank-current">
            GTBank Current — ₦1,842,500
          </SelectItem>
          <SelectItem value="opay-spending">
            OPay Spending — ₦236,400
          </SelectItem>
          <SelectItem value="kuda-savings">
            Kuda Savings — ₦4,120,000
          </SelectItem>
          <SelectItem value="cash-envelope" disabled>
            Cash Envelope — ₦58,000
          </SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  </div>
);

export const ClosedCategoryPicker = () => (
  <div className="flex w-64 flex-col gap-2">
    <Label htmlFor="sel-category">Expense category</Label>
    <Select defaultValue="food">
      <SelectTrigger id="sel-category" className="w-full">
        <SelectValue placeholder="Choose a category" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="food">Food & Groceries</SelectItem>
        <SelectItem value="transport">Transport</SelectItem>
        <SelectItem value="data">Airtime & Data</SelectItem>
        <SelectItem value="rent">Rent</SelectItem>
      </SelectContent>
    </Select>
  </div>
);
