// SPDX-License-Identifier: Apache-2.0
// Copyright 2026 KALYX
/**
 * Résultat de simulation que l'appelant PEUT fournir à `explainRequest`.
 * Ce paquet ne simule rien lui-même (aucun appel réseau) : branche ton propre
 * simulateur (Alchemy, Tenderly, nœud…) et passe son résultat dans `simulation`.
 */
export interface AssetChange {
  direction: 'out' | 'in';
  assetType: 'NATIVE' | 'ERC20' | 'ERC721' | 'ERC1155' | 'UNKNOWN';
  symbol: string;
  /** Montant brut (string décimal) ; NFT → tokenId. */
  rawAmount: string;
  decimals: number;
  contract?: string;
  tokenId?: string;
  logo?: string;
  counterparty?: string;
}

export interface Simulation {
  /**
   * 'alchemy' et 'node' : mouvements simulés ; 'call' : la transaction passerait
   * (vérifié), mais ce qui bouge n'a pas pu être lu ; 'static' : rien n'a tourné.
   */
  source: 'alchemy' | 'node' | 'call' | 'static';
  changes: AssetChange[];
  /** Approbations accordées par la tx (décodées, même en statique). */
  approvals: { spender: string; token: string; unlimited: boolean; all?: boolean }[];
  /** La simulation a tourné et dit que la transaction ÉCHOUERAIT (message du nœud, court). */
  error?: string;
}

/** Vrai quand des mouvements d'actifs ont réellement été simulés. */
export const simulatedChanges = (s: Simulation | null | undefined): boolean => !!s && !s.error && (s.source === 'alchemy' || s.source === 'node');
