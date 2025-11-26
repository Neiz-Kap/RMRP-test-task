/*
Нужно создать двумерный массива 10х10 с случайными числами в интервале [-100..100]
Вывести этот массив в консоль в читаемом виде
В выведенном массиве:
- Пометить строку с минимальным числом - звездочкой
- В каждой строке вывести наименьшее положительное число
- В каждой строке написать какое минимальное кол-во чисел необходимо заменить чтобы не встречалось 3 положительных или отрицательных числа подряд.

По мимо правильности решения будет учитываться человекочитаемость и понятность выведенных данных.
Платформа выполнения NodeJS. Не допускается использование сторонних библиотек.
*/

class ArrayHandler {
  private readonly ROWS = 10
  private readonly COLS = 10

  private array: number[][] = []
  private minValue: number = Infinity
  private minValueRowIndex: number = Infinity
  constructor() {
    this.array = this.generateArray()
    this.findGlobalMinimum()
  }

  private getRandomValue(minNumber: number, maxValue: number) {
    return Math.floor(Math.random() * (maxValue - minNumber + 1)) + minNumber
  }

  private generateArray(): number[][] {
    const arr: number[][] = new Array(this.ROWS)

    for (let i = 0; i < this.ROWS; i++) {
      arr[i] = new Array(this.COLS)
      for (let j = 0; j < this.COLS; j++) {
        arr[i][j] = this.getRandomValue(-100, 100)
      }
    }

    return arr
  }

  private findGlobalMinimum(): void {
    for (let i = 0; i < this.ROWS; i++) {
      for (let j = 0; j < this.COLS; j++) {
        if (this.array[i][j] < this.minValue) {
          this.minValue = this.array[i][j]
          this.minValueRowIndex = i
        }
      }
    }
  }

  private findMinPositiveInRow(row: number[]): number | null {
    let minPositive = Infinity

    for (const value of row) {
      if (value > 0 && value < minPositive) {
        minPositive = value
      }
    }

    return minPositive !== Infinity ? minPositive : null
  }

  private calculateMinReplacementsForRow(row: number[]): number {
    let replacements = 0
    let currentSequenceLength = 1

    for (let i = 1; i < row.length; i++) {
      const currentSign = Math.sign(row[i])
      const prevSign = Math.sign(row[i - 1])

      if (currentSign === prevSign && currentSign !== 0) {
        currentSequenceLength++
        if (currentSequenceLength >= 3) {
          replacements++
          currentSequenceLength = 1
        }
      } else {
        currentSequenceLength = 1
      }
    }

    return replacements
  }

  public printArray(): void {
    console.log(
      "Двумерный массив 10x10 со случайными числами от -100 до 100:\n",
    )

    const minPositiveNumbers: (number | null)[] = []
    const replacementsNeeded: number[] = []

    // Вычисляем данные для каждой строки
    for (let i = 0; i < this.ROWS; i++) {
      minPositiveNumbers.push(this.findMinPositiveInRow(this.array[i]))
      replacementsNeeded.push(
        this.calculateMinReplacementsForRow(this.array[i]),
      )
    }

    // Выводим массив с форматированием
    for (let i = 0; i < this.ROWS; i++) {
      const rowMarker = i === this.minValueRowIndex ? " *" : "  "
      const rowValues = this.array[i]
        .map((val) => val.toString().padStart(4))
        .join(" ")

      const minPositiveInfo =
        minPositiveNumbers[i] !== null
          ? `Наим. полож.: ${minPositiveNumbers[i]}`
          : "Нет полож. чисел"

      const replacementsInfo = `Замены: ${replacementsNeeded[i]}`

      console.log(`Строка ${i}${rowMarker}: ${rowValues}`)
      console.log(
        `         ${minPositiveInfo.padEnd(20)} | ${replacementsInfo}`,
      )

      // Разделитель между строками для лучшей читаемости
      if (i < this.ROWS - 1) {
        console.log("         " + "-".repeat(60))
      }
    }
  }

  public getMinValueInfo(): { value: number; rowIndex: number } {
    return {
      value: this.minValue,
      rowIndex: this.minValueRowIndex,
    }
  }
}

const arrayHandler = new ArrayHandler()
arrayHandler.printArray()

// Дополнительная информация для проверки
const minInfo = arrayHandler.getMinValueInfo()
console.log("=".repeat(70))

console.log(`\nДополнительная информация:`)
console.log(`Глобальное минимальное значение: ${minInfo.value}`)
console.log(`Находится в строке: ${minInfo.rowIndex}`)
