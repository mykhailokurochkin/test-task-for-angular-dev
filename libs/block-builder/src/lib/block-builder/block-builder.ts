import { Component, input, signal, computed, effect, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'lib-block-builder',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './block-builder.html',
  styleUrls: ['./block-builder.css'],
})
export class BlockBuilderComponent implements OnDestroy {
  data = input<Record<string, unknown>>({});
  
  blocks = signal<{ key: string; label: string; value: string | number }[]>([]);
  keys = computed(() => Object.keys(this.data()));
  requestedKey = signal<string | null>(null);
  
  private timerId: ReturnType<typeof setInterval> | undefined;

  constructor() {
    effect(() => {
      const currentData = this.data();
      const currentKeys = this.keys();
      this.blocks.set(
        currentKeys.map(k => ({
          key: k,
          label: k.charAt(0).toUpperCase() + k.slice(1),
          value: currentData[k] as string | number
        }))
      );
    }, { allowSignalWrites: true });

    this.initTimer();
  }

  ngOnDestroy() {
    if (this.timerId) {
      clearInterval(this.timerId);
    }
  }

  moveUp(index: number) {
    if (index === 0) return;
    const current = [...this.blocks()];
    [current[index - 1], current[index]] = [current[index], current[index - 1]];
    this.blocks.set(current);
  }

  moveDown(index: number) {
    if (index === this.blocks().length - 1) return;
    const current = [...this.blocks()];
    [current[index + 1], current[index]] = [current[index], current[index + 1]];
    this.blocks.set(current);
  }

  deleteBlock(index: number) {
    const current = [...this.blocks()];
    current.splice(index, 1);
    this.blocks.set(current);
  }

  addBlock() {
    const newBlock = { key: 'custom', label: 'Custom Attribute', value: 'Value' };
    this.blocks.set([...this.blocks(), newBlock]);
  }

  private initTimer() {
    this.timerId = setInterval(() => {
      const current = this.blocks();
      if (current.length === 0) return;
      const randomIndex = Math.floor(Math.random() * current.length);
      const targetKey = current[randomIndex].key;
      this.requestedKey.set(targetKey);
      setTimeout(() => this.requestedKey.set(null), 10000);
    }, 60000);
  }
}

