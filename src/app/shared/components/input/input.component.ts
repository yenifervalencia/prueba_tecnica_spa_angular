import { CommonModule } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-input',
  imports: [
    CommonModule,
    MatInputModule,
    MatFormFieldModule,
    FormsModule,
    ReactiveFormsModule,
  ],
  templateUrl: './input.component.html',
  styleUrl: './input.component.css',
  standalone: true,
})
export class InputComponent implements OnInit {
  @Input() title = '';
  @Input() control_name = '';
  @Input() control = new FormControl<string>('');
  @Input() type = 'text';
  @Input() description = '';
  @Output() onChange = new EventEmitter<{
    control_name: string;
    control: FormControl;
  }>();

  ngOnInit(): void {
    this.control?.valueChanges.subscribe(() =>
      this.onChange.emit({
        control_name: this.control_name,
        control: this.control,
      })
    );
  }
}
