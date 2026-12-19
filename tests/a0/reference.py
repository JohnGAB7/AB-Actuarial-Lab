"""Corrigé indépendant, utilisé seulement pour vérifier que les tests et les contenus sont justes.
Ne pas l'ouvrir avant d'avoir fait l'exercice."""


def pure_premium(probabilities, amounts):
    return sum(p * c for p, c in zip(probabilities, amounts))


def pay_after_deductible(amount, deductible):
    return max(amount - deductible, 0)


def gross_premium(pure, loading):
    return pure / (1 - loading)
