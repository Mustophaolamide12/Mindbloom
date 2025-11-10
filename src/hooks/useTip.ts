import { useState, useCallback } from 'react';
import { useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { parseUnits } from 'viem';
import { CREATOR_ADDRESS, USDC_BASE_ADDRESS } from '../types';

const USDC_ABI = [
  {
    name: 'transfer',
    type: 'function',
    stateMutability: 'nonpayable',
    inputs: [
      { name: 'to', type: 'address' },
      { name: 'amount', type: 'uint256' }
    ],
    outputs: [{ name: '', type: 'bool' }]
  }
] as const;

export const useTip = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [amount, setAmount] = useState('0.02');
  
  const { data: hash, writeContract, isPending, isError, error } = useWriteContract();
  
  const { isLoading: isConfirming, isSuccess } = useWaitForTransactionReceipt({
    hash,
  });

  const sendTip = useCallback(async (tipAmount: string) => {
    try {
      const amountInWei = parseUnits(tipAmount, 6); // USDC has 6 decimals
      
      writeContract({
        address: USDC_BASE_ADDRESS,
        abi: USDC_ABI,
        functionName: 'transfer',
        args: [CREATOR_ADDRESS, amountInWei],
      });
    } catch (err) {
      console.error('Error sending tip:', err);
    }
  }, [writeContract]);

  const openTipModal = useCallback(() => setIsOpen(true), []);
  const closeTipModal = useCallback(() => setIsOpen(false), []);

  return {
    isOpen,
    amount,
    setAmount,
    sendTip,
    openTipModal,
    closeTipModal,
    isPending,
    isConfirming,
    isSuccess,
    isError,
    error,
    hash,
  };
};
