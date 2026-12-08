import { test, expect } from '@playwright/test';
import { messageToHtml } from '../lib/contact-email';

test('message line breaks become <br /> for every newline style', () => {
  expect(messageToHtml('one\ntwo')).toBe('one<br />two');
  expect(messageToHtml('one\r\ntwo')).toBe('one<br />two');
  expect(messageToHtml('one\rtwo')).toBe('one<br />two');
  expect(messageToHtml('a\n\nb')).toBe('a<br /><br />b');
});

test('message HTML is escaped before line breaks are added', () => {
  expect(messageToHtml('<script>x</script>\n"hi" & \'bye\'')).toBe(
    '&lt;script&gt;x&lt;/script&gt;<br />&quot;hi&quot; &amp; &#039;bye&#039;',
  );
});

test('a literal backslash-n is left alone', () => {
  expect(messageToHtml('path\\nfile')).toBe('path\\nfile');
});
