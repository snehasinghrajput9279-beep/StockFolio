import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Banknote,
  ChevronRight,
  CircleDollarSign,
  Gift,
  Landmark,
  LifeBuoy,
  LogOut,
  ReceiptText,
  Smartphone,
  UserPlus,
  Wallet,
} from "lucide-react";
import Avatar from "../../components/ui/Avatar";
import Button from "../../components/ui/Button";
import Card from "../../components/ui/Card";
import Modal from "../../components/ui/Modal";
import PageHeader from "../../components/ui/PageHeader";
import StatTile from "../../components/ui/StatTile";
import { useAccount } from "../../hooks/useAccount";
import { useAuth } from "../../hooks/useAuth";
import { useBasket } from "../../hooks/useBasket";
import { formatINR, formatUSD } from "../../lib/format";
import AddMoneyPanel from "./panels/AddMoneyPanel";
import BankAccountsPanel from "./panels/BankAccountsPanel";
import EditProfilePanel from "./panels/EditProfilePanel";
import FamilyPanel from "./panels/FamilyPanel";
import HelpPanel from "./panels/HelpPanel";
import OrdersPanel from "./panels/OrdersPanel";
import ReferPanel from "./panels/ReferPanel";
import TradeBalancePanel from "./panels/TradeBalancePanel";
import UpiPanel from "./panels/UpiPanel";
import styles from "./ProfilePage.module.css";

const PANELS = {
  editProfile: { title: "Edit profile", render: (props) => <EditProfilePanel {...props} /> },
  addMoney: { title: "Add money", render: (props) => <AddMoneyPanel currency="inr" {...props} /> },
  tradeBalance: { title: "Trade balance", render: (props) => <TradeBalancePanel {...props} /> },
  usBalance: {
    title: "US stock balance",
    description: "Add US dollars to invest in international stocks.",
    render: (props) => <AddMoneyPanel currency="usd" {...props} />,
  },
  orders: { title: "Orders & reports", description: "Your account activity, newest first.", render: () => <OrdersPanel /> },
  upi: { title: "UPI details", render: (props) => <UpiPanel {...props} /> },
  bank: { title: "Bank accounts & AutoPay", render: () => <BankAccountsPanel /> },
  help: { title: "Help & support", render: (props) => <HelpPanel {...props} /> },
  refer: { title: "Refer & invite", render: () => <ReferPanel /> },
  family: { title: "Family members", render: () => <FamilyPanel /> },
};

function MenuSection({ title, items, onOpen }) {
  return (
    <Card as="section" padded={false} className={styles.menu}>
      <h2 className={styles.menuTitle}>{title}</h2>
      <ul>
        {items.map(({ id, icon: Icon, label, description, meta }) => (
          <li key={id}>
            <button type="button" className={styles.menuItem} onClick={() => onOpen(id)}>
              <span className={styles.menuIcon}>
                <Icon size={18} />
              </span>
              <span className={styles.menuText}>
                <strong>{label}</strong>
                <small>{description}</small>
              </span>
              {meta && <span className={`${styles.menuMeta} tabular`}>{meta}</span>}
              <ChevronRight size={16} className={styles.chevron} />
            </button>
          </li>
        ))}
      </ul>
    </Card>
  );
}

export default function ProfilePage() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const account = useAccount();
  const basket = useBasket();
  const [activePanel, setActivePanel] = useState(null);

  const panel = activePanel && PANELS[activePanel];
  const closePanel = () => setActivePanel(null);

  const memberSince = new Date(user.memberSince).toLocaleDateString("en-IN", { month: "long", year: "numeric" });
  const primaryBank = account.bankAccounts.find((bank) => bank.primary);

  const sections = [
    {
      title: "Account & trading",
      items: [
        { id: "addMoney", icon: Wallet, label: "Add money", description: "Top up your investment balance" },
        { id: "tradeBalance", icon: Banknote, label: "Trade balance", description: "Cash available to invest", meta: formatINR(account.balances.inr) },
        { id: "usBalance", icon: CircleDollarSign, label: "US stock balance", description: "Funds for international stocks", meta: formatUSD(account.balances.usd) },
        { id: "orders", icon: ReceiptText, label: "Orders & reports", description: "Activity history and statements", meta: account.transactions.length || null },
      ],
    },
    {
      title: "Payments & banking",
      items: [
        { id: "upi", icon: Smartphone, label: "UPI details", description: account.upiId || "Add a UPI ID for payments" },
        {
          id: "bank",
          icon: Landmark,
          label: "Bank accounts & AutoPay",
          description: primaryBank ? `${primaryBank.bankName} ···· ${primaryBank.lastFour}` : "Link a bank account",
          meta: account.autoPay ? "AutoPay on" : null,
        },
      ],
    },
    {
      title: "More",
      items: [
        { id: "family", icon: UserPlus, label: "Family members", description: "Manage investments together", meta: account.familyMembers.length || null },
        { id: "refer", icon: Gift, label: "Refer & invite", description: "Share InvestorAi with friends" },
        { id: "help", icon: LifeBuoy, label: "Help & support", description: "FAQs and contact options" },
      ],
    },
  ];

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className={styles.page}>
      <PageHeader
        narrow
        leading={<Avatar size={72} alt={user.name} className={styles.avatar} />}
        title={user.name}
        description={[user.email, user.phone && `+91 ${user.phone}`, `Member since ${memberSince}`].filter(Boolean).join(" · ")}
        actions={
          <Button variant="light" onClick={() => setActivePanel("editProfile")}>
            Edit profile
          </Button>
        }
      />

      <Card>
        <div className={styles.stats}>
          <StatTile label="Available balance" value={formatINR(account.balances.inr)} />
          <StatTile label="Basket value" value={formatINR(basket.stocks.length ? basket.totalAmount : 0)} />
          <StatTile label="Basket status" value={!basket.stocks.length ? "Not started" : basket.isConfirmed ? "Confirmed" : "Draft"} />
          <StatTile label="Active SIPs" value={account.sipPlans.length} />
        </div>
      </Card>

      {sections.map((section) => (
        <MenuSection key={section.title} title={section.title} items={section.items} onOpen={setActivePanel} />
      ))}

      <div className={styles.footer}>
        <Button variant="danger" icon={<LogOut size={16} />} onClick={handleLogout}>
          Log out
        </Button>
        <span className={styles.version}>InvestorAi demo · v1.0</span>
      </div>

      <Modal open={Boolean(panel)} title={panel?.title} description={panel?.description} onClose={closePanel}>
        {panel?.render({ onDone: closePanel, onOpen: setActivePanel })}
      </Modal>
    </div>
  );
}
