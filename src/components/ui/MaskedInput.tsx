'use client';

import React from 'react';

interface MaskedInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  mask: 'cpf' | 'phone';
  onValueChange?: (value: string) => void;
}

export const MaskedInput: React.FC<MaskedInputProps> = ({
  mask,
  onValueChange,
  onChange,
  onInput,
  ...props
}) => {
  const applyMask = (value: string): string => {
    const numbers = value.replace(/\D/g, '');

    if (mask === 'cpf') {
      if (numbers.length <= 3) return numbers;
      if (numbers.length <= 6) return `${numbers.slice(0, 3)}.${numbers.slice(3)}`;
      if (numbers.length <= 9) return `${numbers.slice(0, 3)}.${numbers.slice(3, 6)}.${numbers.slice(6)}`;
      return `${numbers.slice(0, 3)}.${numbers.slice(3, 6)}.${numbers.slice(6, 9)}-${numbers.slice(9, 11)}`;
    }

    if (mask === 'phone') {
      if (numbers.length <= 2) return numbers;
      if (numbers.length <= 7) return `(${numbers.slice(0, 2)}) ${numbers.slice(2)}`;
      return `(${numbers.slice(0, 2)}) ${numbers.slice(2, 7)}-${numbers.slice(7, 11)}`;
    }

    return value;
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const maskedValue = applyMask(e.target.value);
    
    // Atualiza o valor do input
    e.target.value = maskedValue;
    
    // Chama o onChange original se existir
    onChange?.(e);
    
    // Chama o callback com apenas números
    const numbers = maskedValue.replace(/\D/g, '');
    onValueChange?.(numbers);
  };

  return (
    <input
      {...props}
      onChange={handleChange}
      maxLength={mask === 'cpf' ? 14 : 15}
    />
  );
};