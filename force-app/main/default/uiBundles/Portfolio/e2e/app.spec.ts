import { test, expect } from '@playwright/test';

for (const width of [1440, 390]) {
  test('career map and subflows at ' + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await expect(
      page.getByRole('heading', { name: 'Pranay Sharma' })
    ).toBeVisible();
    const map = page.getByRole('region', { name: 'Career map' });
    const profile = map.getByRole('button', { name: 'About Me' });
    await expect(profile.getByText('About Me')).toBeVisible();
    await profile.getByText('About Me').click();
    await expect(map.getByRole('heading', { name: 'About me' })).toBeVisible();
    await page.goBack();
    const sections = ['Skills', 'Certifications', 'Projects', 'Experience'];
    for (const name of sections) {
      await expect(
        map.getByRole('button', { name, exact: true })
      ).toBeVisible();
    }
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth)
    ).toBeLessThanOrEqual(width);
    for (const name of sections) {
      await map.getByRole('button', { name, exact: true }).click();
      await expect(
        map.getByRole('heading', { name, exact: true })
      ).toBeVisible();
      await expect(page).toHaveURL(new RegExp('flow=' + name));
      await page.goBack();
    }
    await map.getByRole('button', { name: 'Projects', exact: true }).click();
    await page.reload();
    await expect(
      map.getByRole('heading', { name: 'Projects', exact: true })
    ).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(map.getByText('Explore my work')).toBeVisible();
    await map.getByRole('button', { name: 'Zoom in' }).click();
    await expect(map.getByText('110%')).toBeVisible();
    await map.getByRole('button', { name: 'Reset zoom' }).click();
    await expect(map.getByText('100%')).toBeVisible();
  });
}

test('not found route shows 404', async ({ page }) => {
  await page.goto('/non-existent-route');
  await expect(page.getByRole('heading', { name: '404' })).toBeVisible();
  await expect(page.getByText('Page not found')).toBeVisible();
});

for (const width of [1440, 390]) {
  test('guided tour at ' + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 850 });
    await page.clock.install();
    await page.goto('/');
    const run = page.getByRole('button', { name: 'Run My Flow', exact: true });
    const hint = page.getByRole('tooltip');
    await expect(hint).toContainText('Take a guided tour');
    await page.clock.fastForward(5100);
    await expect(hint).toBeHidden();
    await run.focus();
    await expect(hint).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(hint).toBeHidden();
    await run.click();
    await expect(hint).toBeHidden();
    const tour = page.getByRole('region', { name: 'Guided tour' });
    const click = (name: string) =>
      tour.getByRole('button', { name, exact: true }).click();
    await expect(tour).toContainText('1 / 6');
    await click('Pause');
    await page.clock.fastForward(7000);
    await expect(tour).toContainText('1 / 6');
    await click('Resume');
    await page.clock.fastForward(1500);
    await expect(page.getByRole('heading', { name: 'About me' })).toBeVisible();
    await page.clock.fastForward(16500);
    await expect(tour).toContainText('2 / 6');
    await click('Back');
    for (const name of [
      'Skills',
      'Certifications',
      'Projects',
      'Experience',
      'Contact',
    ]) {
      await click('Next');
      await expect(page.locator('[data-highlight]')).toContainText(name);
      if (name !== 'Contact') {
        await page.clock.fastForward(1500);
        await expect(
          page.getByRole('heading', { name, exact: true })
        ).toBeVisible();
        await expect(page.getByRole('article').first()).toBeVisible();
        await click('Pause');
        await page.clock.fastForward(10000);
        await expect(
          page.getByRole('heading', { name, exact: true })
        ).toBeVisible();
        await click('Resume');
      }
    }
    await click('Replay');
    await expect(tour).toContainText('1 / 6');
    await click('Exit');
    await expect(run).toBeFocused();
    await run.click();
    await page.keyboard.press('Escape');
    await expect(tour).toHaveCount(0);
  });
}

test('architecture, skill selector and local debug history', async ({
  page,
}) => {
  await page.goto('/');
  await page.getByRole('button', { name: /Built for Salesforce/ }).click();
  await expect(page.getByRole('dialog')).toContainText('Vite + UI Bundle');
  await page.keyboard.press('Escape');
  const map = page.getByRole('region', { name: 'Career map' });
  await map.getByRole('button', { name: 'Skills', exact: true }).click();
  await page.getByRole('button', { name: 'TypeScript' }).click();
  await expect(page.getByRole('article')).toContainText('Typed branch data');
  await page.getByRole('button', { name: 'Debug' }).click();
  await expect(page.getByRole('dialog')).toContainText('Opened · Skills');
  await page.keyboard.press('Escape');
  await expect(page).toHaveURL(/flow=Skills/);
});

test('public profile and contact links', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute(
    'href',
    'https://www.linkedin.com/in/pranaysharma7232'
  );
  await expect(page.getByRole('link', { name: 'GitHub' })).toHaveAttribute(
    'href',
    'https://github.com/pranay823'
  );
  await page.getByRole('button', { name: 'Contact', exact: true }).click();
  const panel = page.getByRole('dialog');
  await expect(panel.getByText('pranaysharma.ps.in@gmail.com')).toHaveAttribute(
    'href',
    'mailto:pranaysharma.ps.in@gmail.com'
  );
  await expect(panel.getByText('+91 8949235686')).toHaveAttribute(
    'href',
    'tel:+918949235686'
  );
  await page.keyboard.press('Escape');
  await expect(panel).toBeHidden();
  await page
    .getByRole('region', { name: 'Career map' })
    .getByRole('button', { name: 'Certifications' })
    .click();
  await expect(page.getByText(/35,825 points/)).toBeVisible();
  await expect(
    page.getByRole('link', { name: /View Trailblazer/ })
  ).toHaveAttribute(
    'href',
    'https://www.salesforce.com/trailblazer/yc3sfgu3dt9pbzxd1a'
  );
});

test('resume opens the bundled PDF in a separate tab', async ({ page }) => {
  await page.goto('/');
  const link = page.getByRole('link', { name: 'View Resume' });
  await expect(link).toHaveAttribute('target', '_blank');
  const response = await page.request.get(
    await link.evaluate((el: HTMLAnchorElement) => el.href)
  );
  expect(response.ok()).toBeTruthy();
  expect(response.headers()['content-type']).toContain('application/pdf');
  expect((await response.body()).subarray(0, 5).toString()).toBe('%PDF-');
});
