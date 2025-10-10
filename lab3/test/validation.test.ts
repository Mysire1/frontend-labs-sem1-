import { expect } from 'chai';
import { Validation } from '../src/validation.ts';

describe('Validation Logic', () => {
    describe('isValidYear', () => {
        it('should return true for a valid year in the past', () => {
            const result = Validation.isValidYear('2021');
            expect(result).to.be.true;
        });

        it('should return false for a year in the future', () => {
            const futureYear = (new Date().getFullYear() + 1).toString();
            const result = Validation.isValidYear(futureYear);
            expect(result).to.be.false;
        });

        it('should return false for a non-numeric string', () => {
            expect(Validation.isValidYear('abc')).to.be.false;
        });

        it('should return false for a year with less than 4 digits', () => {
            expect(Validation.isValidYear('202')).to.be.false;
        });
    });
});