export const BaseUrl = "https://api.grummanholdings.com";

export const TerminalEndpoint = {
  createTerminalApproval: "v1/terminals/approval",
  getTerminalApproval: "v1/terminals/approval",
  getTerminalStatus: "v1/terminals/status",
  getTerminalDetails: "v1/terminals/details",

};

export const SsidEndpoints = {
  getSsidDetails: "v1/ssids/details",
};

export const AuthEndpoint = {
  login: "v1/auth/capellaos/login",
  refreshToken: "v1/auth/refresh-token"
}

export const AssetEndpoint = {
  getAsset: "v1/assets",
  createAsset: "v1/assets",
  updateAsset: "v1/assets",
}

export const AssetCategoryEndpoint = {
  getCategory: "v1/asset-categories",
}

export const AssetClassEndpoint = {
  getClass: "v1/asset-classes",
}

export const AssetCategoryEndpoint = {
  getCategory: "v1/asset-categories",
}
export const AssetClassEndpoint = {
  getClass: "v1/asset-classes",
}

export const AssetTypeEndpoint = {
  getAssetTypes: "v1/asset-types",
}

export const ExchangePair = {
  getExchangePair: "v1/exchange-pairs/",
  getRateUpdateList: "v1/exchange-pairs/capellaos"
}

export const OrderBooksEndpoint = {
  getOrderBooks: 'v1/order-books',
  updateExchangeRate: 'v1/order-books'
}

export const ExchangeList = {
  getExchangeList: "v1/listings/",
}
