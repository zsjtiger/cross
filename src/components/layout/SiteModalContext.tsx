"use client";

import React, { createContext, useContext, useState } from "react";

export interface ArticleModalItem {
  category: string;
  title: string;
  date?: string;
  summary: string;
  highlights: string[];
  tag?: string;
}

interface SiteModalContextValue {
  consultOpen: boolean;
  consultTopic: string;
  setConsultTopic: (topic: string) => void;
  searchOpen: boolean;
  authOpen: boolean;
  articleItem: ArticleModalItem | null;
  openConsultModal: (defaultTopic?: string) => void;
  closeConsultModal: () => void;
  openSearchModal: () => void;
  closeSearchModal: () => void;
  openAuthModal: () => void;
  closeAuthModal: () => void;
  openArticleModal: (item: ArticleModalItem) => void;
  closeArticleModal: () => void;
}

const SiteModalContext = createContext<SiteModalContextValue | null>(null);

export function SiteModalProvider({ children }: { children: React.ReactNode }) {
  const [consultOpen, setConsultOpen] = useState(false);
  const [consultTopic, setConsultTopic] = useState("卓盈 Zoyine CRM 产品演示");
  const [searchOpen, setSearchOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [articleItem, setArticleItem] = useState<ArticleModalItem | null>(null);

  const openConsultModal = (defaultTopic?: string) => {
    if (defaultTopic) {
      setConsultTopic(defaultTopic);
    }
    setSearchOpen(false);
    setAuthOpen(false);
    setArticleItem(null);
    setConsultOpen(true);
  };

  const openSearchModal = () => {
    setConsultOpen(false);
    setAuthOpen(false);
    setArticleItem(null);
    setSearchOpen(true);
  };

  const openAuthModal = () => {
    setConsultOpen(false);
    setSearchOpen(false);
    setArticleItem(null);
    setAuthOpen(true);
  };

  const openArticleModal = (item: ArticleModalItem) => {
    setConsultOpen(false);
    setSearchOpen(false);
    setAuthOpen(false);
    setArticleItem(item);
  };

  return (
    <SiteModalContext.Provider
      value={{
        consultOpen,
        consultTopic,
        setConsultTopic,
        searchOpen,
        authOpen,
        articleItem,
        openConsultModal,
        closeConsultModal: () => setConsultOpen(false),
        openSearchModal,
        closeSearchModal: () => setSearchOpen(false),
        openAuthModal,
        closeAuthModal: () => setAuthOpen(false),
        openArticleModal,
        closeArticleModal: () => setArticleItem(null),
      }}
    >
      {children}
    </SiteModalContext.Provider>
  );
}

export function useSiteModals() {
  const ctx = useContext(SiteModalContext);
  if (!ctx) {
    throw new Error("useSiteModals must be used inside SiteModalProvider");
  }
  return ctx;
}
