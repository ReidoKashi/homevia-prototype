import { expect, test } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.goto('/#/guide')
  await page.getByRole('button', { name: /reset demo data/i }).click()
  await page.goto('/#/patients')
})

test('filters patients and resumes a saved visit after reload', async ({
  page,
}) => {
  await page.getByRole('button', { name: /^active/i }).click()
  await expect(page.getByRole('row', { name: /Mary Wilson/ })).toBeVisible()
  await page.getByRole('button', { name: /resume visit note/i }).click()
  await page
    .getByLabel('Treatments & medication review')
    .fill('Reviewed fictional medication list.')
  await page
    .getByLabel('Education & caregiver instructions')
    .fill('Reviewed warning signs with patient and caregiver.')
  await page.getByRole('button', { name: /save draft/i }).click()
  await page.reload()
  await expect(page.getByLabel('Treatments & medication review')).toHaveValue(
    'Reviewed fictional medication list.',
  )
})

test('validates, resumes, and completes a representative admission', async ({
  page,
}) => {
  await page.getByRole('button', { name: /new patient/i }).click()
  await page.getByRole('button', { name: /save & continue/i }).click()
  await expect(page.getByText('This field is required.').first()).toBeVisible()

  await page.getByLabel('First name *').fill('Jordan')
  await page.getByLabel('Last name *').fill('Reed')
  await page.getByLabel('Date of birth *').fill('1955-04-12')
  await page.getByLabel('Home address *').fill('42 Fictional Way')
  await page.getByRole('button', { name: /save & continue/i }).click()
  await page.reload()
  await page.getByRole('button', { name: /previous/i }).click()
  await expect(page.getByLabel('First name *')).toHaveValue('Jordan')
  await page.getByRole('button', { name: /save & continue/i }).click()

  await page.getByLabel('Contact name *').fill('Taylor Reed')
  await page.getByLabel('Relationship *').fill('Adult child')
  await page.getByLabel('Contact phone *').fill('(555) 010-2211')
  await page.getByRole('button', { name: /save & continue/i }).click()
  await page
    .getByLabel('Referring facility *')
    .fill('Fictional Regional Hospital')
  await page
    .getByLabel('Reason for transition *')
    .fill('Return home after a fictional inpatient stay.')
  await page.getByRole('button', { name: /save & continue/i }).click()
  await page.getByLabel('Fictional payer *').fill('Demo Health Plan')
  await page.getByLabel('Fictional member ID *').fill('DEMO-42')
  await page.getByRole('button', { name: /save & continue/i }).click()
  await page.getByLabel('Primary diagnosis *').fill('Deconditioning')
  await page.getByLabel('Allergies *').fill('No known allergies')
  await page.getByRole('button', { name: /save & continue/i }).click()
  await page.getByLabel('Medication *').fill('Demo medication')
  await page.getByLabel('Dose & frequency *').fill('10 mg daily')
  await page.getByRole('button', { name: /save & continue/i }).click()
  await page.getByLabel('Blood pressure *').fill('122/74')
  await page.getByRole('button', { name: /save & continue/i }).click()
  await page.getByLabel('Home setting *').fill('Single-story home')
  await page
    .getByLabel('Caregiver support *')
    .fill('Adult child available daily')
  await page.getByRole('button', { name: /save & continue/i }).click()
  await page.getByRole('button', { name: /complete admission/i }).click()

  await expect(page.getByRole('heading', { name: 'Jordan Reed' })).toBeVisible()
  await expect(page.getByText('active', { exact: true }).first()).toBeVisible()
})

test('completes a visit, discharge, timeline, and printable episode', async ({
  page,
}, testInfo) => {
  await page.goto('/#/patients/mary-wilson/visits/visit-draft')
  await page.getByLabel('Departure time').fill('10:00')
  await page
    .getByLabel('Treatments & medication review')
    .fill('Medication list reconciled.')
  await page
    .getByLabel('Education & caregiver instructions')
    .fill('Warning signs reviewed.')
  await page
    .getByLabel('Progress toward goals')
    .fill('Goals progressing as expected.')
  await page.getByLabel('Follow-up actions').fill('Confirm walker delivery.')
  await page.getByRole('button', { name: /complete visit/i }).click()
  await expect(
    page.getByRole('heading', { name: /journey timeline/i }),
  ).toBeVisible()
  if (testInfo.project.name === 'mobile') {
    await page.getByRole('button', { name: /outstanding next steps/i }).click()
  }
  await page.getByRole('button', { name: /discharge planning/i }).click()
  await page
    .getByRole('button', { name: /continue to final discharge/i })
    .click()
  await page
    .getByLabel('Final condition')
    .fill('Stable and prepared for transition.')
  await page
    .getByLabel('Goal outcomes')
    .fill('Safety and medication goals met.')
  await page
    .getByLabel('Final instructions')
    .fill('Keep scheduled follow-up and monitor warning signs.')
  await page.getByRole('button', { name: /complete discharge/i }).click()
  await expect(page).toHaveURL(/#\/patients\/mary-wilson$/)
  await expect(
    page.getByRole('heading', { name: 'Final Discharge' }),
  ).toBeVisible()
  await expect(
    page.getByText('discharged', { exact: true }).first(),
  ).toBeVisible()
  await page.goto('/#/print/mary-wilson/episode')
  await expect(page.getByRole('heading', { name: 'Mary Wilson' })).toBeVisible()
  await expect(page.getByText('Complete Episode Packet')).toBeVisible()
})

test('mobile layout has no horizontal page overflow', async ({
  page,
}, testInfo) => {
  test.skip(testInfo.project.name !== 'mobile')
  await page.goto('/#/patients/mary-wilson')
  const overflow = await page.evaluate(
    () =>
      document.documentElement.scrollWidth -
      document.documentElement.clientWidth,
  )
  expect(overflow).toBeLessThanOrEqual(1)
  await expect(
    page.getByRole('navigation', { name: 'Mobile navigation' }),
  ).toBeVisible()
  await expect(
    page.getByRole('button', { name: /continue today’s visit/i }).first(),
  ).toBeVisible()
})
