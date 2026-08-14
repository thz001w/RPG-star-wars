import random


class Player:
    def __init__(self, name, hp=100, attack=10, force=30):
        self.name = name
        self.hp = hp
        self.max_hp = hp
        self.attack = attack
        self.force = force
        self.max_force = force
        self.level = 1
        self.quests = []

    def attack(self, enemy):
        damage = self.attack + random.randint(1, 6)
        enemy.hp = max(0, enemy.hp - damage)
        return damage

    def use_force(self, enemy):
        if self.force < 10:
            return 0
        self.force -= 10
        damage = self.attack + 12 + random.randint(1, 8)
        enemy.hp = max(0, enemy.hp - damage)
        return damage

    def heal(self):
        if self.force < 5:
            return False
        self.force -= 5
        self.hp = min(self.max_hp, self.hp + 20)
        return True

    def take_damage(self, amount):
        self.hp = max(0, self.hp - amount)
        return self.hp

    def is_alive(self):
        return self.hp > 0


class Enemy:
    def __init__(self, name, hp, attack):
        self.name = name
        self.hp = hp
        self.attack = attack

    def attack(self, player):
        damage = self.attack + random.randint(0, 5)
        player.take_damage(damage)
        return damage

    def is_alive(self):
        return self.hp > 0


class Game:
    def __init__(self):
        self.player = None
        self.quests = []
        self.enemies = [
            Enemy("Stormtrooper", 30, 5),
            Enemy("Sith", 45, 8),
            Enemy("Wookiee", 55, 10),
            Enemy("Darth Vader", 70, 14),
        ]

    def add_quest(self, description):
        self.quests.append(description)

    def complete_current_quest(self):
        if self.quests:
            self.quests.pop(0)

    def choose_hero(self):
        print("Escolha seu herói:")
        print("1 - Jedi (ataque médio, cura forte)")
        print("2 - Sith (ataque alto, força intensa)")
        print("3 - Bounty Hunter (saúde alta)")

        choice = input("Sua escolha: ").strip()

        if choice == "1":
            self.player = Player("Luke Skywalker", hp=110, attack=12, force=35)
        elif choice == "2":
            self.player = Player("Darth Maul", hp=95, attack=15, force=40)
        elif choice == "3":
            self.player = Player("Jango Fett", hp=130, attack=11, force=25)
        else:
            self.player = Player("Leia Organa", hp=100, attack=10, force=30)

        self.add_quest("Resgatar um droide enviado para o planeta Tatooine")
        self.add_quest("Derrotar um Sith infiltrado na base rebelde")
        print(f"Bem-vindo, {self.player.name}! Sua jornada em Star Wars começou.")

    def show_status(self):
        if self.player is None:
            return
        print(f"\n{self.player.name}")
        print(f"Vida: {self.player.hp}/{self.player.max_hp}")
        print(f"Força: {self.player.force}/{self.player.max_force}")
        print(f"Nível: {self.player.level}")
        if self.quests:
            print(f"Missão atual: {self.quests[0]}")

    def battle(self, enemy):
        print(f"\nVocê enfrentou {enemy.name}!")

        while self.player.is_alive() and enemy.is_alive():
            self.show_status()
            print("\nAções:")
            print("1 - Ataque com sabre/arma")
            print("2 - Usar Poder da Força")
            print("3 - Curar")
            print("4 - Fugir")

            action = input("Escolha sua ação: ").strip()

            if action == "1":
                damage = self.player.attack(enemy)
                print(f"Você causou {damage} de dano em {enemy.name}.")
            elif action == "2":
                damage = self.player.use_force(enemy)
                if damage > 0:
                    print(f"Poder da Força! Você causou {damage} de dano.")
                else:
                    print("Você não tem força suficiente para usar o Poder da Força.")
            elif action == "3":
                if self.player.heal():
                    print("Você se curou e recuperou 20 de vida.")
                else:
                    print("Sua força está baixa demais para se curar.")
            elif action == "4":
                print("Você fugiu da batalha.")
                return
            else:
                print("Ação inválida.")
                continue

            if not enemy.is_alive():
                print(f"Você venceu {enemy.name}!")
                self.player.level += 1
                self.player.force = min(self.player.max_force, self.player.force + 5)
                self.complete_current_quest()
                return

            enemy_damage = enemy.attack(self.player)
            print(f"{enemy.name} contra-atacou e causou {enemy_damage} de dano.")

            if not self.player.is_alive():
                print("Seu personagem foi derrotado. A galáxia ficou mais sombria.")
                return

    def run(self):
        print("=== RPG Star Wars ===")
        print("A guerra entre a República e o Império aguarda seu herói.")
        self.choose_hero()

        while True:
            self.show_status()
            print("\nMenu:")
            print("1 - Explorar")
            print("2 - Ver missões")
            print("3 - Sair")
            choice = input("Escolha: ").strip()

            if choice == "1":
                enemy = random.choice(self.enemies)
                self.battle(enemy)
                if not self.player.is_alive():
                    break
            elif choice == "2":
                if not self.quests:
                    print("Nenhuma missão ativa. Você conquistou a galáxia!")
                else:
                    print("Missões:")
                    for idx, quest in enumerate(self.quests, start=1):
                        print(f"{idx}. {quest}")
            elif choice == "3":
                print("Até a próxima, jovem padawan.")
                break
            else:
                print("Opção inválida.")

            if not self.quests and self.player is not None and self.player.is_alive():
                print("\nVocê concluiu todas as missões e salvou a galáxia!")
                break


def main():
    game = Game()
    game.run()


if __name__ == "__main__":
    main()
