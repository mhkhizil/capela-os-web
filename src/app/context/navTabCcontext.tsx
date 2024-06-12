"use client";

import { useRouter } from "next/navigation";
import { ReactNode, createContext, useContext, useState } from "react";

export interface Tab {
  id: string;
  label: string;
  isSelected: boolean;
  path?: string;
}

interface NavTabContextType {
  tabs: Tab[];
  onSelect: (id: string) => void;
  onRemove: (id: string) => void;
  onAdd: (tab: Tab) => void;
}

export const NavTabContext = createContext<NavTabContextType | null>(null);

export const NavTabProvider = ({ children }: { children: ReactNode }) => {
  const router = useRouter();
  const [tabs, setTabs] = useState<Tab[]>([]);
  const onRemove = (id: string) => {
    // const currentIndex = tabs.findIndex((t) => t.id === id);
    // const remainingTabs = tabs.filter((t) => t.id !== id);
    // setTabs(remainingTabs);
    // if (remainingTabs.length === 0) {
    //   router.push("/Dashboard");
    // } 
    // else {
    //   const isRemovedTabSelected = tabs[currentIndex].isSelected;
    //   if (isRemovedTabSelected) {
    //     const newSelectedIndex = currentIndex > 0 ? currentIndex - 1 : currentIndex + 1;

    //   }
    // }


    const currentIndex = tabs.findIndex((t) => t.id === id);
    const remainingTabs = tabs.filter((t) => t.id !== id);

    if (remainingTabs.length === 0) {
      setTabs(remainingTabs);
      router.push("/Dashboard");
    } else {
      // Check if the removed tab was selected
      const isRemovedTabSelected = tabs[currentIndex].isSelected;

      if (isRemovedTabSelected) {
        // Determine the nearest tab to select
        const newSelectedIndex = currentIndex > 0 ? currentIndex - 1 : 0;
        const newTabs = remainingTabs.map((t, index) => ({
          ...t,
          isSelected: index === newSelectedIndex,
        }));

        setTabs(newTabs);
        // Optionally navigate to the path of the newly selected tab if it has a path
        const newSelectedTab = newTabs[newSelectedIndex];
        if (newSelectedTab.path) {
          router.push(newSelectedTab.path);
        }
      } else {
        setTabs(remainingTabs);
      }
    }
  };

  const onSelect = (id: string) => {
    setTabs(
      tabs.map((t) => {
        if (t.id == id) {
          return {
            ...t,
            isSelected: true,
          };
        } else
          return {
            ...t,
            isSelected: false,
          };
      })
    );
  };
  const onAdd = (tab: Tab) => {
    // const tabIds = new Set(tabs.map((t) => t.id));
    // if (!tabIds.has(tab.id)) {
    //   setTabs([...tabs, tab]);
    // }
    const currentTabs = tabs.map((t) => {
      return {
        ...t,
        isSelected: false,
      };
    });
    setTabs([...currentTabs, tab]);
  };

  return (
    <NavTabContext.Provider
      value={{
        tabs: tabs,
        onAdd: onAdd,
        onRemove: onRemove,
        onSelect: onSelect,
      }}
    >
      {children}
    </NavTabContext.Provider>
  );
};

export const useNavTab = () => {
  const context = useContext(NavTabContext);
  if (context == null) {
    throw new Error("useNavTab must be used within a NavTabProvider");
  }
  return context;
};
