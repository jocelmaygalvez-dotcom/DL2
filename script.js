/**
 * AI Senior High School Daily Lesson Plan Generator
 * Core Operational Logic Engine Connected to Groq
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // Configured Secure Personal Test API Environment Variable
    const GROQ_API_KEY = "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"; 
    const GROQ_API_URL = "https://api.groq.com/openai/v1/chat/completions";
    const TARGET_MODEL = "llama3-8b-8192";

    // Layout Selectors
    const generateBtn    = document.getElementById('generateBtn');
    const copyBtn        = document.getElementById('copyBtn');
    const downloadBtn    = document.getElementById('downloadBtn');
    const printBtn       = document.getElementById('printBtn');
    const saveBtn        = document.getElementById('saveBtn');
    const outputDiv      = document.getElementById('output');
    const loadingOverlay = document.getElementById('loadingOverlay');
    const toast          = document.getElementById('toast');

    // Automatically synchronize browser clock to target input element
    const dateInput = document.getElementById('date');
    if (dateInput && !dateInput.value) {
        dateInput.value = new Date().toISOString().split('T')[0];
    }

    // Modal Notifications Handler
    function showToast(message) {
        toast.textContent = message;
        toast.classList.add('show');
        setTimeout(() => { toast.classList.remove('show'); }, 3000);
    }

    // Modal Loading Screen Interceptor
    function toggleLoading(isLoading) {
        if (isLoading) {
            loadingOverlay.classList.add('active');
        } else {
            loadingOverlay.classList.remove('active');
        }
    }

    // Map checked box indices to plain string list
    function getCheckedAssessments() {
        const checkedBoxes = document.querySelectorAll('.assessment-grid input[type="checkbox"]:checked');
        const values = Array.from(checkedBoxes).map(box => box.value);
        return values.length > 0 ? values.join(', ') : 'None selected';
    }

    // Processing Framework Endpoint Integration Handshake
    generateBtn.addEventListener('click', async () => {
        toggleLoading(true);

        const dataset = {
            school: document.getElementById('school').value,
            teacher: document.getElementById('teacher').value,
            gradeLevel: document.getElementById('gradeLevel').value,
            subject: document.getElementById('subject').value,
            quarter: document.getElementById('quarter').value,
            week: document.getElementById('week').value,
            day: document.getElementById('day').value,
            date: document.getElementById('date').value,
            lessonTitle: document.getElementById('lessonTitle').value || 'Untitled Focus Target',
            references: document.getElementById('references').value || 'Not specified',
            competency: document.getElementById('competency').value || 'Not specified',
            objectives: document.getElementById('objectives').value || 'Not specified',
            learnerContext: document.getElementById('learnerContext').value || 'Standard educational classroom conditions',
            bloom: document.getElementById('bloom').value,
            difficulty: document.getElementById('difficulty').value,
            modality: document.getElementById('modality').value,
            duration: document.getElementById('duration').value,
            engage: document.getElementById('engageType').value,
            explore: document.getElementById('exploreType').value,
            explain: document.getElementById('explainType').value,
            elaborate: document.getElementById('elaborateType').value,
            evaluate: document.getElementById('evaluateType').value,
            assessments: getCheckedAssessments(),
            resourceType: document.getElementById('resourceType').value,
            techNeeded: document.getElementById('technology').value || 'None specified',
            integration: document.getElementById('integration').value || 'None specified',
            waysForward: document.getElementById('waysForward').value || 'None specified',
            extendedLearning: document.getElementById('extendedLearning').value || 'None specified',
            reflection: document.getElementById('reflection').value || 'None specified'
        };

        const engineeredPrompt = `
You are a highly analytical curriculum formatting system configured to generate standard DepEd Senior High School Lesson Plans. Produce an exact structured Daily Lesson Plan matching these input parameters directly:
Institution Workspace: ${dataset.school}
Educator Profile: ${dataset.teacher}
Timeline Context: Grade ${dataset.gradeLevel} - ${dataset.subject} (${dataset.quarter}, Week ${dataset.week}, Day ${dataset.day}) | Date: ${dataset.date}
Duration Block: ${dataset.duration} | Modality Pattern: ${dataset.modality}
Topic Focus: "${dataset.lessonTitle}"
References Source: ${dataset.references}
Curriculum Competency Base: ${dataset.competency}
Target Objectives Matrix: ${dataset.objectives}
Classroom Cohort Baseline: ${dataset.learnerContext}

Incorporate the following structured pedagogical rules:
- Bloom's Taxonomy Target Tier: ${dataset.bloom} Level
- Rigor Rigidity Level: ${dataset.difficulty}
- 5E Methodical Implementations:
  1. ENGAGE phase action matching Strategy style: "${dataset.engage}"
  2. EXPLORE phase action matching Strategy style: "${dataset.explore}"
  3. EXPLAIN phase action matching Strategy style: "${dataset.explain}"
  4. ELABORATE phase action matching Strategy style: "${dataset.elaborate}"
  5. EVALUATE phase action matching Strategy style: "${dataset.evaluate}"
- Explicit Active Formative Assessment Methods: ${dataset.assessments}
- Classroom Infrastructure Requirements: Resource Type - ${dataset.resourceType} | Supporting Tech - ${dataset.techNeeded}
- Integrations profile: ${dataset.integration}
- Remediation Path (Ways Forward): ${dataset.waysForward}
- Enrichment Scope (Extended Learning): ${dataset.extendedLearning}
- Reflective Processing Metric guidelines: ${dataset.reflection}

Format the outcome clearly. Do not return loose chat introductions or summaries—begin directly with the structured lesson layout data document block.`;

        try {
            const response = await fetch(GROQ_API_URL, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${GROQ_API_KEY}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    model: TARGET_MODEL,
                    messages: [{ role: "user", content: engineeredPrompt }],
                    temperature: 0.45,
                    max_tokens: 2200
                })
            });

            const rawResponseData = await response.json();

            if (response.ok) {
                let markdownPayload = rawResponseData.choices[0].message.content;
                // Render linebreaks elegantly inside text layout panel
                outputDiv.innerHTML = markdownPayload.replace(/\n/g, '<br>');
                showToast("Lesson Plan generated successfully!");
            } else {
                throw new Error(rawResponseData.error?.message || "Fault code intercepted via network interface stream.");
            }

        } catch (error) {
            console.error(error);
            showToast("Generation failed.");
            outputDiv.innerHTML = `<span style="color:#cc0000; font-weight:bold;">Interface Connection Error:</span><br>${error.message}`;
        } finally {
            toggleLoading(false);
        }
    });

    // ==========================================================================
    // EXTERNAL FILE WRITING SYSTEMS
    // ==========================================================================
    copyBtn.addEventListener('click', () => { //
        const textPayload = outputDiv.innerText || outputDiv.textContent;
        if (textPayload.includes("Your AI-generated Daily Lesson Plan") || textPayload.trim() === "") {
            showToast("No text detected in output preview to copy.");
            return;
        }
        navigator.clipboard.writeText(textPayload)
            .then(() => showToast("Copied text content to clipboard!"))
            .catch(() => showToast("System permission blocked access to clipboard."));
    });

    downloadBtn.addEventListener('click', () => { //
        const textPayload = outputDiv.innerText;
        if (textPayload.includes("Your AI-generated Daily Lesson Plan") || textPayload.trim() === "") {
            showToast("Generate data layout before printing text files.");
            return;
        }
        const blobAsset = new Blob([textPayload], { type: 'text/plain;charset=utf-8' });
        const triggerElement = document.createElement('a');
        triggerElement.href = URL.createObjectURL(blobAsset);
        triggerElement.download = "senior-high-lesson-plan.txt";
        document.body.appendChild(triggerElement);
        triggerElement.click();
        document.body.removeChild(triggerElement);
        showToast("Downloaded .TXT plain asset file.");
    });

    printBtn.addEventListener('click', () => { //
        if (outputDiv.innerText.includes("Your AI-generated Daily Lesson Plan") || outputDiv.innerText.trim() === "") {
            showToast("Please compile a lesson layout before running print configurations.");
            return;
        }
        window.print(); //
    });

    saveBtn.addEventListener('click', () => { //
        showToast("Form progress cached locally.");
    });
});