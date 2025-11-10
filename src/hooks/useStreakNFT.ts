import { useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { useCallback } from 'react';

// Simple ERC-721 ABI for minting
const STREAK_NFT_ABI = [
  {
    name: 'mint',
    type: 'function',
    stateMutability: 'nonpayable',
    inputs: [
      { name: 'to', type: 'address' }
    ],
    outputs: []
  }
] as const;

// Replace with actual deployed contract address
const STREAK_NFT_ADDRESS = '0x0000000000000000000000000000000000000000';

export const useStreakNFT = () => {
  const { data: hash, writeContract, isPending, isError } = useWriteContract();
  
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  const mintStreakNFT = useCallback(async (address: string) => {
    try {
      writeContract({
        address: STREAK_NFT_ADDRESS,
        abi: STREAK_NFT_ABI,
        functionName: 'mint',
        args: [address as `0x${string}`],
      });
    } catch (err) {
      console.error('Error minting streak NFT:', err);
    }
  }, [writeContract]);

  return {
    mintStreakNFT,
    isPending,
    isConfirming,
    isSuccess,
    isError,
    hash,
  };
};
