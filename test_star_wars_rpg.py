import pytest

from star_wars_rpg import Player, Enemy, Game


def test_player_attack_reduces_enemy_hp():
    player = Player("Luke")
    enemy = Enemy("Stormtrooper", 30, 5)

    player.attack(enemy)

    assert enemy.hp == 20


def test_enemy_attack_reduces_player_hp():
    player = Player("Leia")
    enemy = Enemy("Sith", 18, 8)

    enemy.attack(player)

    assert player.hp == 92


def test_game_can_add_and_remove_quest():
    game = Game()
    game.add_quest("Resgatar um droid")

    assert len(game.quests) == 1
    game.complete_current_quest()
    assert len(game.quests) == 0
