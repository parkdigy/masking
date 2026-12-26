# @pdg/masking

Typescript Masking Module

## 설치
```
npm install -D @pdg/masking @pdg/formatting
```

## 계좌번호 마스킹

계좌번호에서 숫자의 3분의 2 이상을 가운데부터 `*`로 바꾸고, 나머지 숫자는 앞뒤에 나누어 유지합니다. 유지할 숫자가 홀수면 앞쪽에 한 자리 더 남기며, 하이픈 등 숫자가 아닌 문자는 그대로 유지합니다.

```typescript
import { maskingBankAccountNumber } from '@pdg/masking';

maskingBankAccountNumber('12346789012'); // '12********2'
maskingBankAccountNumber('123-33-2234567'); // '12*-**-*****67'
```
