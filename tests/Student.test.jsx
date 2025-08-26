import { render, screen } from '@testing-library/react';
import Student from '../src/components/Student';
import { describe, it } from 'vitest';
import userEvent from '@testing-library/user-event';

const student = { name: 'Alice', grade: 'A' };

describe('Student Component', () => {

  it('renders student name and grade', () => {
    render(<Student student={student} />);
    const info = screen.getByTestId('student-info');
    expect(info).toHaveTextContent('Alice - A');
  });

  it("presence of button",()=>{
    render(<Student student={student}/>)
    const button=screen.getByRole('button',{name:/mark attendance/i})
    expect(button).toBeInTheDocument()
  })

  it("changes status from Absent to Present when button is clicked",async()=>{
    render(<Student student={student}/>) 
    //check initial status
    const absent=screen.getByText(/Status:Absent/i)
    expect(absent).toBeInTheDocument()
    // Click the button
    const button=screen.getByRole('button',{name:/mark attendance/i});
    await userEvent.click(button);
    //check status change after clicking button
    const present=screen.getByText(/Status:Present/i)
    expect(present).toBeInTheDocument()
  })

});