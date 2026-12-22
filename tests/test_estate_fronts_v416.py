"""Proof that polygon cuts and rear edges alone cannot receive windows."""

from scripts.build_estate_fronts_v416 import confirmed


def test_wall_requires_two_matching_triangles_at_correct_height() -> None:
  a, b = [0, 0], [8, 0]
  corners = [(0, 300, 0), (800, 300, 0), (800, 1800, 0), (0, 1800, 0)]
  u, v, w, t = corners
  for one, two in [((u, v, w), (u, w, t)), ((u, v, t), (v, w, t))]:
    proof = {tuple(sorted(one))}
    assert not confirmed(proof, a, b, 3, 18)
    proof.add(tuple(sorted(two)))
    assert confirmed(proof, a, b, 3, 18)
    assert confirmed(proof, b, a, 3, 18)
    assert not confirmed(proof, a, b, 3, 17.99)
    assert not confirmed(proof, a, [7, 0], 3, 18)
