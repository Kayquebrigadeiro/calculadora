import math

def somar(a, b):
    return a + b

def subtrair(a, b):
    return a - b

def multiplicar(a, b):
    return a * b

def dividir(a, b):
    if b == 0:
        raise ZeroDivisionError("Não é possível dividir por zero.")
    return a / b

def potencia(a, b):
    return a ** b

def raiz(a):
    if a < 0:
        raise ValueError("Não existe raiz real de número negativo.")
    return math.sqrt(a)

def porcentagem(a, b):
    return (a * b) / 100

def obter_numero(msg):
    while True:
        try:
            return float(input(msg))
        except ValueError:
            print("⚠️ Entrada inválida! Digite um número válido.")

def menu():
    print("\n=== CALCULADORA CLI ===")
    print("1 - Somar")
    print("2 - Subtrair")
    print("3 - Multiplicar")
    print("4 - Dividir")
    print("5 - Potência")
    print("6 - Raiz quadrada")
    print("7 - Porcentagem")
    print("0 - Sair")

while True:
    menu()
    opcao = input("Escolha uma opção: ")

    try:
        if opcao == "1":
            a = obter_numero("Digite o primeiro número: ")
            b = obter_numero("Digite o segundo número: ")
            print("Resultado:", somar(a, b))

        elif opcao == "2":
            a = obter_numero("Digite o primeiro número: ")
            b = obter_numero("Digite o segundo número: ")
            print("Resultado:", subtrair(a, b))

        elif opcao == "3":
            a = obter_numero("Digite o primeiro número: ")
            b = obter_numero("Digite o segundo número: ")
            print("Resultado:", multiplicar(a, b))

        elif opcao == "4":
            a = obter_numero("Digite o primeiro número: ")
            b = obter_numero("Digite o segundo número: ")
            print("Resultado:", dividir(a, b))

        elif opcao == "5":
            a = obter_numero("Digite o número: ")
            b = obter_numero("Digite a potência: ")
            print("Resultado:", potencia(a, b))

        elif opcao == "6":
            a = obter_numero("Digite o número: ")
            print("Resultado:", raiz(a))

        elif opcao == "7":
            a = obter_numero("Digite o valor total: ")
            b = obter_numero("Digite a porcentagem (%): ")
            print("Resultado:", porcentagem(a, b))

        elif opcao == "0":
            print("Encerrando...")
            break

        else:
            print("⚠️ Opção inválida, tente novamente.")

    except ZeroDivisionError as e:
        print("Erro:", e)
    except ValueError as e:
        print("Erro:", e)
