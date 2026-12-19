"""Module A0, séance 1 : prime pure, franchise et prime commerciale. À toi d'écrire le corps des fonctions.

Lance les tests : python -m pytest tests/a0/test_s01_prime.py
Un test « skipped » veut dire que la fonction n'est pas encore écrite.
"""


def pure_premium(probabilities, amounts):
    """Expected annual claim cost: sum of p_k * c_k (at most one claim a year)."""
    raise NotImplementedError


def pay_after_deductible(amount, deductible):
    """Amount paid by the insurer for one claim: max(amount - deductible, 0)."""
    raise NotImplementedError


def gross_premium(pure, loading):
    """Gross premium P when loadings are a share `loading` of P: pure / (1 - loading)."""
    raise NotImplementedError
