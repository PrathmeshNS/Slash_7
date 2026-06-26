import { useShortcutStore, useCollectionStore } from "@/stores";
import Icon from "./Icon";

const DashboardStats = () => {
  const shortcutList = useShortcutStore().getShortcutList();
  const collectionList = useCollectionStore().getCollectionList();

  const stats = [
    {
      name: "Total Links",
      value: shortcutList.length,
      icon: <Icon.Link className="w-5 h-5 text-primary" />,
    },
    {
      name: "Active Links",
      value: shortcutList.length, // Placeholder for now without backend support
      icon: <Icon.Zap className="w-5 h-5 text-yellow-500" />,
    },
    {
      name: "Collections",
      value: collectionList.length,
      icon: <Icon.LibrarySquare className="w-5 h-5 text-green-500" />,
    },
    {
      name: "Total Clicks",
      value: "—", // Requires backend analytics API
      icon: <Icon.MousePointerClick className="w-5 h-5 text-blue-500" />,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6 w-full">
      {stats.map((stat, idx) => (
        <div key={idx} className="bg-card text-card-foreground border border-border rounded-xl p-5 shadow-sm flex flex-row items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">{stat.name}</p>
            <p className="text-2xl font-bold mt-1">{stat.value}</p>
          </div>
          <div className="p-3 bg-muted/50 rounded-full">{stat.icon}</div>
        </div>
      ))}
    </div>
  );
};

export default DashboardStats;
