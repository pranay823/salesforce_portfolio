import { test, expect } from '@playwright/test';

for (const width of [1440, 390]) {
  test('Pranay 360 and subflows at ' + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/');
    await expect(
      page.getByRole('heading', { name: 'Pranay Sharma' })
    ).toBeVisible();
    const map = page.getByRole('region', { name: 'Pranay 360' });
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

test('architecture and skill selector', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: /Built for Salesforce/ }).click();
  await expect(page.getByRole('dialog')).toContainText('Vite + UI Bundle');
  await page.keyboard.press('Escape');
  const map = page.getByRole('region', { name: 'Pranay 360' });
  await map.getByRole('button', { name: 'Skills', exact: true }).click();
  await page.getByRole('button', { name: 'Administration' }).click();
  await expect(page.getByRole('article')).toContainText('Manage access');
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
    .getByRole('region', { name: 'Pranay 360' })
    .getByRole('button', { name: 'Certifications' })
    .click();
  const credential = page
    .getByRole('article')
    .filter({ hasText: 'Salesforce Certified Agentforce Specialist' });
  await expect(credential).toContainText('Issued November 2025');
  await expect(credential.locator('img')).toHaveJSProperty('naturalWidth', 186);
  await expect(
    credential.getByRole('link', { name: 'Verify certification' })
  ).toHaveAttribute(
    'href',
    'https://trailhead.salesforce.com/en/credentials/verification/'
  );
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

test('training is part of the journey only', async ({ page }) => {
  await page.goto('/');
  const map = page.getByRole('region', { name: 'Pranay 360' });
  await map.getByRole('button', { name: 'About Me' }).click();
  await map.getByRole('button', { name: 'My Journey' }).click();
  await expect(map.getByText(/11 Dec 2026/).last()).toBeVisible();
  const markers = map
    .getByRole('group', { name: 'Journey milestones' })
    .getByRole('button');
  await expect(markers).toHaveCount(5);
  await markers.last().click();
  await map.getByRole('button', { name: 'Previous' }).click();
  await expect(map.getByText('Pre-onboarding training').last()).toBeVisible();
  await page.keyboard.press('Escape');
  await markers.first().click();
  await expect(map.getByText(/9.14/)).toBeVisible();
  await map.getByRole('button', { name: 'Next' }).click();
  await expect(
    map.getByRole('heading', { name: 'Geeks2Connect' })
  ).toBeVisible();
  await page.keyboard.press('Escape');
  await map.getByRole('button', { name: 'Overview' }).click();
  await expect(map.getByText(/Claude Code/)).toBeVisible();
  await page.getByRole('navigation').getByText('Experience').click();
  await expect(map.getByRole('listitem')).toHaveCount(3);
  await expect(map).not.toContainText('training');
});

for (const width of [1440, 390]) {
  test('manual journey map at ' + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/?flow=About+me');
    await page.getByRole('button', { name: 'My Journey' }).click();
    const group = page.getByRole('group', { name: 'Journey milestones' });
    const cards = group.getByRole('button');
    await expect(cards).toHaveCount(5);
    await expect(group).toContainText('Pre-onboarding training');
    await expect(page.getByRole('button', { name: /Replay/ })).toHaveCount(0);
    const institute = 'Poornima Institute of Engineering and Technology';
    await expect(cards.first().getByText(institute)).toBeVisible();
    await expect(cards.first()).toContainText('Bachelor of Technology in Computer Science');
    await cards.first().click();
    await expect(page.locator('.milestone-panel')).toContainText(institute);
    await expect(page.getByRole('button', { name: 'Previous' })).toBeDisabled();
    await page.keyboard.press('Escape');
    await cards.last().click();
    await expect(page.getByRole('button', { name: 'Next' })).toBeDisabled();
    await page.getByRole('button', { name: 'Close details' }).click();
    await expect(group.getByText('AASE', { exact: true })).toBeVisible();
  });
}

for (const width of [390, 1440]) {
  test('skills schema at ' + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/?flow=Skills');
    const schema = page.locator('.schema');
    await expect(schema).toContainText('10 categories · 44 skills');
    const categories = schema.locator('.category-rail button');
    const viewAll = schema.getByRole('button', { name: 'View All' });
    if (width === 390) await expect(viewAll).toBeVisible();
    else await expect(viewAll).toBeHidden();
    await expect(categories.nth(1)).toContainText('Salesforce Clouds');
    await expect(categories.nth(2)).toContainText('Integration');
    const search = schema.getByRole('searchbox');
    await expect(schema.locator('.schema-table').getByText('OmniStudio', { exact: true })).toBeVisible();
    await search.fill('omni');
    await expect(schema.locator('h5')).toHaveText('OmniStudio');
    await search.fill('copilot');
    await expect(schema.locator('h5')).toHaveText('GitHub Copilot');
    await schema.getByRole('button', { name: 'GitHub', exact: true }).click();
    await expect(schema.locator('h5')).toHaveText('GitHub');
    await search.fill('zzzz');
    await schema.getByText('Clear search').click();
    await categories.filter({ hasText: 'Frontend Development' }).click();
    await schema
      .locator('.schema-table button')
      .filter({ hasText: 'React' })
      .click();
    await expect(schema.locator('h5')).toHaveText('React');
    expect(
      await schema.evaluate(el => el.scrollWidth - el.clientWidth)
    ).toBeLessThan(2);
  });
}

for (const width of [390, 1440]) {
  test('ProjectExchange at ' + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/?flow=Projects');
    const gallery = page.getByRole('region', { name: 'ProjectExchange' });
    await expect(gallery.getByRole('article')).toHaveCount(2);
    await expect(gallery.getByRole('link')).toHaveCount(0);
    await gallery.getByRole('button', { name: 'Inventory' }).click();
    await gallery.getByRole('button', { name: 'Live Demo' }).click();
    await expect(gallery.getByRole('status')).toHaveText(
      'Live demo is currently unavailable.'
    );
    await gallery.getByRole('button', { name: 'Dismiss message' }).click();
    await gallery.getByRole('button', { name: 'Project Details' }).click();
    await expect(page.getByRole('dialog')).toContainText('Batch Apex');
    await page.keyboard.press('Escape');
    await expect(page.getByRole('dialog')).toBeHidden();
    await gallery.getByRole('searchbox').fill('Google Forms');
    await gallery.getByText('Clear filters').click();
    await gallery.getByRole('searchbox').fill('Google Forms');
    await gallery.getByRole('button', { name: 'Live Demo' }).click();
    await expect(gallery.getByRole('status')).toHaveText(
      'Live demo is currently unavailable.'
    );
    await gallery.getByRole('button', { name: 'Dismiss message' }).click();
    await gallery.getByRole('button', { name: 'Project Details' }).click();
    await expect(page.getByRole('dialog')).toContainText('Jul 2025');
    await page.getByRole('button', { name: 'Close details' }).click();
    await gallery.getByRole('searchbox').clear();
    await expect(gallery.getByRole('article')).toHaveCount(2);
    expect(
      await gallery.evaluate(el => el.scrollWidth - el.clientWidth)
    ).toBeLessThan(2);
  });
}

for (const width of [390, 1440]) {
  test('experience console at ' + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/?flow=Experience');
    const consoleView = page.getByRole('article', {
      name: 'Experience Console',
    });
    const tabs = consoleView.getByRole('group', { name: 'Company workspaces' });
    await expect(
      consoleView.getByRole('heading', { name: 'Accenture' })
    ).toBeVisible();
    await tabs.getByText('Untangle IT').click();
    await expect(consoleView).toContainText('31 Mar 2026');
    const record = consoleView.getByRole('region', {
      name: 'Employment record',
    });
    await expect(record).toContainText('Claude Code');
    await expect(record).toContainText(
      'Lightning Web Components and Apex classes'
    );
    await expect(record).toContainText(
      'deploy changes between Salesforce environments'
    );
    await expect(
      consoleView.getByText('Claude Code', { exact: true })
    ).toBeVisible();
    await expect(consoleView).toContainText('No linked projects');
    await tabs.getByText('Geeks2Connect').click();
    await consoleView.getByRole('button', { name: 'Contributions' }).click();
    await expect(
      consoleView
        .getByText(/Automated stock reconciliation with Batch Apex/)
        .first()
    ).toBeVisible();
    for (const name of [/Franchise Service/, /Inventory & Order/]) {
      await consoleView.getByRole('button', { name }).click();
      await expect(page.getByRole('dialog')).toContainText('Geeks2Connect');
      await page.keyboard.press('Escape');
      await expect(page.getByRole('dialog')).toBeHidden();
    }
    expect(
      await consoleView.evaluate(el => el.scrollWidth - el.clientWidth)
    ).toBeLessThan(2);
  });
}

for (const width of [390, 1440]) {
  test('contact enquiry at ' + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.route('**/session/csrf**', route =>
      route.fulfill({ json: { csrfToken: 'local-test' } })
    );
    let attempts = 0;
    await page.route(
      '**/services/apexrest/portfolio/enquiries**',
      async route => {
        const body = route.request().postDataJSON();
        expect(body).toMatchObject({
          subject: 'Job Opportunity',
          fullName: 'Test Person',
          email: 'test@example.com',
          message: 'Test enquiry',
        });
        attempts++;
        await route.fulfill({
          status: attempts === 1 ? 500 : attempts === 2 ? 409 : 201,
          json: { saved: attempts === 3 },
        });
      }
    );
    await page.goto('/');
    await page.getByRole('button', { name: 'Contact', exact: true }).click();
    const panel = page.getByRole('dialog');
    const submit = panel.getByRole('button', { name: 'Send Message' });
    await submit.click();
    expect(attempts).toBe(0);
    await panel.getByLabel('Full name').fill('Test Person');
    await panel.getByLabel('Email address').fill('test@example.com');
    await panel.getByLabel('Subject').selectOption('Job Opportunity');
    await panel.getByLabel('Message', { exact: true }).fill('Test enquiry');
    await submit.click();
    await expect(panel.getByRole('alert')).toContainText('email me directly');
    await submit.click();
    await expect(panel.getByRole('alert')).toContainText('10 minutes');
    await submit.click();
    await expect(panel.getByRole('status')).toContainText('received');
    await panel.getByText('Send another message').click();
    await expect(panel.getByLabel('Full name')).toHaveValue('');
    expect(
      await panel.evaluate(el => el.scrollWidth - el.clientWidth)
    ).toBeLessThan(2);
  });
}

for (const width of [390, 1440]) {
  test('Pranay AI launcher at ' + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.route('**/assets/js/bootstrap.min.js', route =>
      route.fulfill({
        contentType: 'text/javascript',
        body: `
      window.embeddedservice_bootstrap = {
        settings:{},
        init(org, name) {
          if (name === 'Pranay_AI_Chat' && this.settings.hideChatButtonOnLoad) window.dispatchEvent(new Event('onEmbeddedMessagingReady'));
        },
        utilAPI:{launchChat:async()=>{document.title='Chat requested'}}
      };
    `,
      })
    );
    await page.goto('/');
    const launcher = page.getByRole('button', { name: 'Open Pranay AI' });
    await expect(
      page.locator('.toolbar').getByRole('button', { name: 'Open Pranay AI' })
    ).toBeVisible();
    await launcher.click();
    const panel = page.getByRole('dialog', { name: 'Pranay AI' });
    await expect(page).toHaveTitle('Chat requested');
    await expect(panel).toBeHidden();
  });
}

test('Pranay AI keeps navigation available when chat fails locally', async ({ page }) => {
  await page.route('**/bootstrap.min.js', route => route.abort());
  await page.goto('/');
  await page.getByRole('button', { name: 'Open Pranay AI' }).click();
  const panel = page.getByRole('dialog', { name: 'Pranay AI' });
  await expect(panel).toContainText('approved Experience Cloud domain');
  await panel.getByRole('button', { name: 'Projects' }).click();
  await expect(page).toHaveURL(/flow=Projects/);
});

for (const width of [390, 1440]) {
  test('Pranay AI section links at ' + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/?source=test');
    const base = 'https://pranaysharma-dev-ed.develop.my.site.com/Portfolio/';
    const message = (text: string, role = 'Chatbot', id = text) =>
      page.evaluate(({ text, role, id }) => {
        const conversationEntry = {
          identifier: id,
          sender: { role },
          entryPayload: JSON.stringify({ abstractMessage: { staticContent: { text } } }),
        };
        window.dispatchEvent(new CustomEvent('onEmbeddedMessageSent', {
          detail: { conversationEntry },
        }));
      }, { text, role, id });
    await message(base + '?flow=Projects', 'EndUser');
    await message('He worked on two projects.');
    await message('https://example.com/?flow=Skills');
    await message(base + '?flow=Skills&redirect=bad');
    await message(base + 'assets/Pranay-Sharma-Resume.pdf');
    await message(base + '?flow=Resume');
    await expect(page).toHaveURL(/\?source=test$/);
    for (const flow of ['Projects', 'Skills', 'Experience', 'Certifications', 'About+me', 'MyJourney']) {
      await message('Open ' + flow + ': ' + base + '?flow=' + flow + '\nMinimize chat to see the section.');
      await expect(page).toHaveURL(url => url.search === '?source=test&flow=' + flow);
    }
    await expect(page.getByRole('group', { name: 'Journey milestones' })).toBeVisible();
    await message(base + '?flow=Contact');
    await expect(page.getByRole('dialog', { name: 'Contact Pranay' })).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page).toHaveURL(/\?source=test$/);
    await message(base + '?flow=Contact');
    await expect(page.getByRole('dialog')).toHaveCount(0);
    await page.goto('/?flow=Journey');
    await expect(page.getByRole('group', { name: 'Journey milestones' })).toBeVisible();
    await message(base);
    await expect(page.getByRole('link', { name: 'View Resume' })).toHaveAttribute('href', /assets\/Pranay-Sharma-Resume\.pdf$/);
  });
}

test('Pranay AI résumé shortcut resolves to the actual PDF', async ({ page }) => {
  const pdf = page.waitForResponse(response =>
    response.url().endsWith('/assets/Pranay-Sharma-Resume.pdf')
  );
  await page.goto('/?flow=Resume', { waitUntil: 'commit' });
  const response = await pdf;
  expect(response.ok()).toBeTruthy();
  expect(response.headers()['content-type']).toContain('application/pdf');
});

for (const width of [360, 390, 1440]) {
  test('flow spacing and scroll reset at ' + width, async ({ page }) => {
    await page.setViewportSize({ width, height: width === 360 ? 800 : 580 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');
    const viewport = page.locator('.viewport');
    const skills = page.locator('.branch button').filter({ hasText: 'Skills' });
    await page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
    await skills.click();
    await expect(page).toHaveURL(/flow=Skills/);
    await expect.poll(() => page.evaluate(() => window.scrollY), { timeout: 1500 }).toBe(0);
    await expect(viewport).toHaveJSProperty('scrollTop', 0);
    await page.goBack();
    await expect(skills).toBeVisible();
    const stemGap = await page.locator('.stem').evaluate(stem =>
      stem.nextElementSibling!.getBoundingClientRect().top - stem.getBoundingClientRect().bottom
    );
    expect(stemGap).toBeGreaterThanOrEqual(7);
    const spacing = await page.locator('.branch').evaluateAll(branches =>
      branches.map(branch => {
        const card = branch.querySelector('button')!.getBoundingClientRect();
        const track = getComputedStyle(branch, '::before');
        const box = branch.getBoundingClientRect();
        const x = box.left + parseFloat(track.left);
        const end = parseFloat(track.borderLeftWidth) ? x + 1 :
          parseFloat(track.borderRightWidth) ? x + parseFloat(track.width) - 1 :
          box.left + box.width / 2;
        return {
          offset: Math.abs(end - (card.left + card.width / 2)),
          gap: card.top - (box.top + parseFloat(track.height)),
        };
      })
    );
    for (const item of spacing) {
      expect(item.offset).toBeLessThan(0.6);
      expect(item.gap).toBeGreaterThanOrEqual(7);
    }
  });
}


for (const width of [360, 390, 768]) {
  test('category launcher at ' + width, async ({ page }) => {
    await page.setViewportSize({ width, height: 780 });
    await page.goto('/?flow=Skills');
    const rail = page.getByRole('group', { name: 'Skill categories' });
    const categories = rail.getByRole('button');
    await expect(categories).toHaveCount(10);
    await expect(categories.first()).toBeInViewport({ ratio: 0.98 });
    await expect(categories.nth(1)).toBeInViewport();
    expect(await rail.evaluate(el => el.scrollWidth > el.clientWidth)).toBe(true);
    await categories.first().focus();
    await page.keyboard.press('ArrowRight');
    await expect(categories.nth(1)).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(categories.nth(1)).toHaveAttribute('aria-pressed', 'true');
    const trigger = page.getByRole('button', { name: 'View All' });
    const sheet = page.getByRole('dialog', { name: 'All categories' });
    await trigger.click();
    await expect(sheet).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(sheet).toBeHidden();
    await expect(trigger).toBeFocused();
    await expect(page).toHaveURL(/flow=Skills/);
    await page.getByRole('searchbox').fill('omni');
    await expect(categories).toHaveCount(1);
    await trigger.click();
    await expect(sheet.locator('.category-grid button')).toHaveCount(10);
    await sheet.getByRole('button', { name: /AI-Assisted Development/ }).click();
    await expect(sheet).toBeHidden();
    await expect(page.getByRole('searchbox')).toHaveValue('');
    await expect(categories.last()).toHaveAttribute('aria-pressed', 'true');
    await expect(categories.last()).toBeInViewport({ ratio: 0.98 });
    await expect(page.locator('.schema-table h4')).toHaveText('AI-Assisted Development');
    await trigger.click();
    await sheet.getByRole('button', { name: 'Close categories' }).click();
    await expect(sheet).toBeHidden();
    await trigger.click();
    await expect(sheet.getByRole('button', { name: /AI-Assisted Development/ })).toHaveAttribute('aria-pressed', 'true');
  });
}
