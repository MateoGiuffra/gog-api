import { mock } from 'jest-mock-extended';
import PurchaseService from '../../src/services/purchase_service.js';
import { DraftPurchase } from '@unq-ui/gog-model-js/src/model/Drafts.js';

describe('PurchaseService', () => {
  let purchaseService;
  const gogServiceMock = mock();

  beforeEach(() => {
    jest.clearAllMocks();
    const safeReset = (obj) => Object.values(obj).forEach(v => { if (v && typeof v.mockReset === 'function') v.mockReset(); });
    safeReset(gogServiceMock);
    purchaseService = new PurchaseService(gogServiceMock);
  });

  describe('buyItems', () => {
    it('should process a purchase successfully', async () => {
      const userId = '1';
      const purchaseData = {
        cardName: 'Test Card',
        cardNumber: '1234-5678-9012-3456',
        cardExpiration: '12/25',
        cardCvv: '123'
      };
      const purchaseDraft = new DraftPurchase(purchaseData.cardNumber, purchaseData.cardName, purchaseData.cardExpiration, purchaseData.cardCvv);
      const expectedResult = { success: true };

      gogServiceMock.purchase.mockReturnValue(expectedResult);

      const result = await purchaseService.buyItems(userId, purchaseData);

      expect(result).toBe(expectedResult);
      expect(gogServiceMock.purchase).toHaveBeenCalledWith(userId, expect.any(DraftPurchase));
      const actualPurchaseArg = gogServiceMock.purchase.mock.calls[0][1];
      expect(actualPurchaseArg.cardNumber).toBe(purchaseData.cardNumber);
      expect(actualPurchaseArg.cardHolder).toBe(purchaseData.cardName);
      expect(actualPurchaseArg.expirationDate).toBe(purchaseData.cardExpiration);
      expect(actualPurchaseArg.cvv).toBe(purchaseData.cardCvv);
    });

    it('should throw a validation error for invalid purchase data', async () => {
      const userId = '1';
      const purchaseData = {
        // cardName is missing
        cardNumber: '1234-5678-9012-3456',
        cardExpiration: '12/25',
        cardCvv: '123'
      };

      await expect(purchaseService.buyItems(userId, purchaseData)).rejects.toThrow('cardName is a required field');
      expect(gogServiceMock.purchase).not.toHaveBeenCalled();
    });
  });
});
