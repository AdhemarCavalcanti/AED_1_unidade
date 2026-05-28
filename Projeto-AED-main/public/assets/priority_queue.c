#include <stdio.h>
#include <stdlib.h>
#include <string.h>

#define MAX 32

typedef struct {
    char name[32];
    int priority;
    char condition[64];
} Patient;

Patient heap[MAX];
int heap_size = 0;

void swap(Patient *a, Patient *b) {
    Patient temp = *a;
    *a = *b;
    *b = temp;
}

void push(Patient p) {

    if (heap_size >= MAX) {
        printf("\nFila cheia!\n");
        return;
    }

    int i = heap_size++;

    heap[i] = p;

    // HEAPIFY UP
    while (i > 0) {

        int parent = (i - 1) / 2;

        if (heap[i].priority >= heap[parent].priority)
            break;

        swap(&heap[i], &heap[parent]);

        i = parent;
    }

    printf("\nPaciente %s inserido com sucesso!\n", p.name);
}

Patient pop() {

    if (heap_size == 0) {
        printf("\nFila vazia!\n");

        Patient empty = {"", -1, ""};
        return empty;
    }

    Patient top = heap[0];

    heap[0] = heap[--heap_size];

    int i = 0;

    // HEAPIFY DOWN
    while (1) {

        int left = 2 * i + 1;
        int right = 2 * i + 2;

        int smallest = i;

        if (
            left < heap_size &&
            heap[left].priority < heap[smallest].priority
        ) {
            smallest = left;
        }

        if (
            right < heap_size &&
            heap[right].priority < heap[smallest].priority
        ) {
            smallest = right;
        }

        if (smallest == i)
            break;

        swap(&heap[i], &heap[smallest]);

        i = smallest;
    }

    return top;
}

void showQueue() {

    if (heap_size == 0) {
        printf("\nFila vazia.\n");
        return;
    }

    // COPIA DA HEAP
    Patient tempHeap[MAX];
    int tempSize = heap_size;

    for (int i = 0; i < heap_size; i++) {
        tempHeap[i] = heap[i];
    }

    printf("\n===== FILA ORDENADA =====\n");

    int position = 1;

    while (heap_size > 0) {

        Patient p = pop();

        printf(
            "%d. %s | Prioridade %d | %s\n",
            position++,
            p.name,
            p.priority,
            p.condition
        );
    }

    printf("=========================\n");

    // RESTAURA A HEAP
    for (int i = 0; i < tempSize; i++) {
        heap[i] = tempHeap[i];
    }

    heap_size = tempSize;
}

int main() {

    int option;

    while (1) {

        printf("\n===== TRIAGEM HOSPITALAR =====\n");
        printf("1 - Adicionar paciente\n");
        printf("2 - Atender próximo paciente\n");
        printf("3 - Mostrar fila\n");
        printf("0 - Sair\n");
        printf("Escolha: ");

        scanf("%d", &option);

        getchar();

        if (option == 1) {

            Patient p;

            printf("\nNome: ");
            fgets(p.name, sizeof(p.name), stdin);

            p.name[strcspn(p.name, "\n")] = 0;

            printf("Prioridade (1-4): ");
            scanf("%d", &p.priority);

            getchar();

            printf("Condição: ");
            fgets(p.condition, sizeof(p.condition), stdin);

            p.condition[strcspn(p.condition, "\n")] = 0;

            push(p);
        }

        else if (option == 2) {

            Patient next = pop();

            if (next.priority != -1) {

                printf(
                    "\nAtendendo: %s | Prioridade %d | %s\n",
                    next.name,
                    next.priority,
                    next.condition
                );
            }
        }

        else if (option == 3) {

            showQueue();
        }

        else if (option == 0) {

            printf("\nEncerrando sistema...\n");
            break;
        }

        else {

            printf("\nOpção inválida!\n");
        }
    }

    return 0;
}