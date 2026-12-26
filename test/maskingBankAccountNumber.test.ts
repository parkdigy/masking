import masking, { maskingBankAccountNumber } from '../src';

describe('maskingBankAccountNumber', () => {
  it('숫자의 가운데 3분의 2 이상을 마스킹하고 하이픈을 유지한다', () => {
    expect(maskingBankAccountNumber('123456789012')).toBe('12********12');
    expect(maskingBankAccountNumber('12346789012')).toBe('12********2');
    expect(maskingBankAccountNumber('123-33-2234567')).toBe('12*-**-*****67');
    expect(maskingBankAccountNumber('12--345678-9012')).toBe('12--******-**12');
  });

  it('빈 값과 숫자가 아닌 문자를 유지한다', () => {
    expect(maskingBankAccountNumber('')).toBe('');
    expect(maskingBankAccountNumber('1')).toBe('*');
    expect(maskingBankAccountNumber('12')).toBe('**');
    expect(maskingBankAccountNumber('123')).toBe('1**');
    expect(maskingBankAccountNumber('123456')).toBe('1****6');
    expect(maskingBankAccountNumber(' - ')).toBe(' - ');
    expect(maskingBankAccountNumber('A1-2 B')).toBe('A*-* B');
  });

  it('기본 내보내기에서도 사용할 수 있다', () => {
    expect(masking.bankAccountNumber('123-45')).toBe('1**-**');
  });
});
