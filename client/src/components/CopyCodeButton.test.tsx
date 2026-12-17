import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { CopyCodeButton } from './CopyCodeButton';

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

describe('copy code', () => {
  it('copies the exact source and confirms success', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    vi.stubGlobal('navigator', { clipboard: { writeText } });
    render(<CopyCodeButton code={'const answer = 42;\n'} />);
    fireEvent.click(screen.getByRole('button', { name: 'Copy code' }));
    await screen.findByText('Copied!');
    expect(writeText).toHaveBeenCalledWith('const answer = 42;\n');
  });

  it('surfaces clipboard denial instead of reporting success', async () => {
    vi.stubGlobal('navigator', { clipboard: { writeText: vi.fn().mockRejectedValue(new Error('Permission denied')) } });
    const error = vi.spyOn(console, 'error').mockImplementation(() => undefined);
    render(<CopyCodeButton code="source" />);
    fireEvent.click(screen.getByRole('button', { name: 'Copy code' }));
    await waitFor(() => expect(screen.getByText('Copy failed')).toBeTruthy());
    expect(error).toHaveBeenCalledWith('Clipboard copy failed', expect.any(Error));
  });
});
