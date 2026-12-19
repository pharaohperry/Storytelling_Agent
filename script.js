class StoryExpander {
    constructor() {
        this.conversationHistory = [];
        this.currentStory = null;
        this.initializeElements();
        this.attachEventListeners();
    }

    initializeElements() {
        this.storySeedInput = document.getElementById('story-seed');
        this.expandBtn = document.getElementById('expand-btn');
        this.loading = document.getElementById('loading');
        this.storyContent = document.getElementById('story-content');
        this.storyTitleDiv = document.getElementById('story-title');
        this.charactersDiv = document.getElementById('characters');
        this.plotArcsDiv = document.getElementById('plot-arcs');
        this.worldBuildingDiv = document.getElementById('world-building');
        this.refinementInput = document.getElementById('refinement-input');
        this.refineBtn = document.getElementById('refine-btn');
        
        // Multimedia elements
        this.multimediaGallery = document.getElementById('multimedia-gallery');
        this.generateConceptArtBtn = document.getElementById('generate-concept-art');
        this.generateCharacterPortraitsBtn = document.getElementById('generate-character-portraits');
        this.generateMoodBoardBtn = document.getElementById('generate-mood-board');
        
        // Export elements
        this.exportPdfBtn = document.getElementById('export-pdf');
        this.exportMarkdownBtn = document.getElementById('export-markdown');
    }

    attachEventListeners() {
        this.expandBtn.addEventListener('click', () => this.expandStory());
        this.refineBtn.addEventListener('click', () => this.refineStory());
        
        // Multimedia event listeners
        this.generateConceptArtBtn.addEventListener('click', () => this.generateConceptArt());
        this.generateCharacterPortraitsBtn.addEventListener('click', () => this.generateCharacterPortraits());
        this.generateMoodBoardBtn.addEventListener('click', () => this.generateMoodBoard());
        
        // Export event listeners
        this.exportPdfBtn.addEventListener('click', () => this.exportAsPDF());
        this.exportMarkdownBtn.addEventListener('click', () => this.exportAsMarkdown());
        
        // Allow Enter key to expand story
        this.storySeedInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' && e.ctrlKey) {
                this.expandStory();
            }
        });
    }

    async expandStory() {
        const storySeed = this.storySeedInput.value.trim();
        if (!storySeed) {
            alert('Please enter a story seed first!');
            return;
        }

        this.showLoading();
        this.conversationHistory = []; // Reset conversation for new story

        try {
            const expandedStory = await this.callChatGPT(this.buildInitialPrompt(storySeed));
            this.currentStory = expandedStory;
            this.displayStory(expandedStory);
            this.hideLoading();
        } catch (error) {
            this.hideLoading();
            this.showError('Failed to expand story. Please check your API key and try again.');
            console.error('Error expanding story:', error);
        }
    }

    async refineStory() {
        const refinement = this.refinementInput.value.trim();
        if (!refinement) {
            alert('Please enter what you\'d like to refine!');
            return;
        }

        this.showLoading();
        this.refinementInput.value = '';

        try {
            const refinedStory = await this.callChatGPT(this.buildRefinementPrompt(refinement));
            this.currentStory = refinedStory;
            this.displayStory(refinedStory);
            this.hideLoading();
        } catch (error) {
            this.hideLoading();
            this.showError('Failed to refine story. Please try again.');
            console.error('Error refining story:', error);
        }
    }

    buildInitialPrompt(storySeed) {
        return `You are a creative story expansion assistant. Take this story seed and expand it into a rich, complex narrative with deep character development and intricate plot arcs.

STORY SEED: "${storySeed}"

Please expand this into a highly detailed and complex story with the following structure:

1. TITLE: A compelling, creative title for this story (2-8 words)

2. CHARACTERS (3-5 main characters with supporting characters):
   For EACH character, provide:
   - Name, age, physical description, and key personality traits
   - Detailed backstory: childhood, formative experiences, relationships, traumas, achievements
   - Core motivations: what drives them, what they fear, what they value most
   - Goals: short-term and long-term objectives, both stated and hidden
   - Internal conflicts: psychological struggles, moral dilemmas, contradictions in their nature
   - External conflicts: obstacles, enemies, societal pressures, or forces working against them
   - Character arc: how they will change throughout the story (beginning state → transformation)
   - Relationships: connections to other characters, family dynamics, friendships, rivalries
   - Strengths and flaws: what makes them capable and what holds them back
   - Unique skills, talents, or abilities
   - Secrets: hidden information about them that may be revealed
   - Voice: how they speak, their mannerisms, distinctive dialogue patterns

3. PLOT ARCS (WRITE THE ACTUAL STORY, not summaries):
   IMPORTANT: You must TELL THE STORY with specific scenes, actions, dialogue, and events. Do NOT just describe what happens - actually write out what happens as if you're narrating the story. Include specific scenes, character interactions, dialogue snippets, and detailed events.
   
   - BEGINNING (Act 1 - 25% of story):
     * Opening scene: Write out the actual opening scene with specific details, actions, and sensory descriptions. Show, don't tell.
     * Character introductions: Write specific scenes showing how each main character is introduced. Include their actions, dialogue, and interactions with others.
     * World establishment: Write scenes that establish the world through character actions and observations, not just description.
     * Inciting incident: Write out the specific event that disrupts the normal world. Show the event happening with actions, reactions, and consequences.
     * Rising tension: Write specific scenes showing early conflicts and obstacles. Include character reactions, decisions, and the consequences of their actions.
     * Plot point 1: Write the specific scene where characters commit to the journey. Show their decision-making process and the moment of commitment.
   
   - MIDDLE (Act 2 - 50% of story):
     * Multiple subplots: Write out 2-3 complete subplots with specific scenes. For each subplot, write the actual scenes showing what happens, not just that it happens. Show characters involved, their actions, conflicts, and how subplots interconnect with the main plot through specific events.
     * Character development moments: Write specific scenes showing characters growing, making mistakes, and learning. Include dialogue, internal thoughts, actions, and the consequences of their choices. Show the transformation happening, don't just say it happens.
     * Rising action: Write specific scenes showing escalating conflicts with increasing stakes. Include detailed actions, character reactions, and the progression of events.
     * Plot twists: Write out 2-3 major plot twists as actual scenes. Show the revelation happening, character reactions, dialogue, and the immediate consequences. Don't just say "a twist happens" - write the actual twist scene with all the details.
     * Midpoint: Write the specific scene that changes direction or raises stakes. Include all the actions, dialogue, and consequences of this pivotal moment.
     * Character relationships: Write specific scenes showing how relationships evolve. Include actual conversations, conflicts between allies, betrayals as they happen, and emotional moments. Show the relationship dynamics through scenes, not just describe them.
     * Obstacles and setbacks: Write specific scenes showing characters facing challenges and experiencing failures. Include the actual obstacles, character attempts to overcome them, and the specific ways they fail or succeed.
     * Darkest moment: Write the specific scene where everything seems lost. Include character emotions, actions, dialogue, and the full weight of the situation.
     * Plot point 2: Write the specific scene with the revelation or decision that leads to the climax. Show the moment of realization or choice with full detail.
   
   - END (Act 3 - 25% of story):
     * Climax setup: Write the specific scenes showing preparation for the final confrontation. Include character planning, gathering resources, and the build-up.
     * Climax: Write out the final confrontation as a complete scene. Include all actions, dialogue, character decisions, conflicts, and the resolution of the main conflict. Show everything happening, don't just summarize.
     * Character resolutions: Write specific scenes showing how each character's arc concludes. Show their final state, their growth, and their new circumstances through scenes.
     * Subplot resolutions: Write specific scenes showing how all subplots are resolved. Include the actual resolution events, not just that they're resolved.
     * Falling action: Write the scenes showing the aftermath of the climax. Include character reactions, consequences, and the immediate results.
     * Resolution: Write specific scenes showing how conflicts are resolved and what the new normal is. Show characters in their new circumstances.
     * Denouement: Write the final scenes showing the characters' new state. Include specific moments, interactions, and a sense of closure.

4. WORLD BUILDING (be comprehensive and immersive):
   - Key locations and settings: Provide 3-5 key locations as a list. For each location, include:
     * Name: The location's name
     * Description: Rich detail including architecture, atmosphere, history, significance, and sensory details
   - Society/culture details: Social hierarchies, political systems, economic structures, customs, traditions, festivals, daily life, class divisions
   - Rules or magic systems: Detailed mechanics, limitations, costs, how they affect the world
   - History: Relevant historical events that shaped the world
   - Technology level: What technology exists, how it affects daily life
   - Geography: Climate, terrain, how geography affects culture and story

Format your response as JSON with this exact structure:
{
  "title": "Compelling Story Title",
  "characters": [
    {
      "name": "Character Name",
      "age": "age",
      "physicalDescription": "detailed physical appearance",
      "traits": "comprehensive personality traits",
      "backstory": "detailed backstory with formative experiences",
      "motivations": "what drives them, fears, values",
      "goals": "short-term and long-term objectives",
      "internalConflicts": "psychological struggles and moral dilemmas",
      "externalConflicts": "obstacles and forces working against them",
      "characterArc": "how they change throughout the story",
      "relationships": "connections to other characters",
      "strengths": "capabilities and positive traits",
      "flaws": "weaknesses and limitations",
      "skills": "unique abilities or talents",
      "secrets": "hidden information about them",
      "voice": "speech patterns and mannerisms"
    }
  ],
  "plotArcs": {
    "beginning": "detailed opening with specific scenes, character introductions, world establishment, inciting incident, and plot point 1 - MUST be a STRING, not an object",
    "middle": "complex middle act with multiple subplots, character development moments, rising action, plot twists (2-3), midpoint, relationship dynamics, obstacles, darkest moment, and plot point 2 - MUST be a STRING, not an object", 
    "end": "climax setup, detailed climax scene, character resolutions, subplot resolutions, falling action, resolution, and denouement - MUST be a STRING, not an object"
  },
  "worldBuilding": {
    "locations": [
      {
        "name": "Location Name",
        "description": "detailed description with architecture, atmosphere, history, significance, sensory details"
      }
    ],
    "society": "social hierarchies, political systems, economic structures, customs, traditions, daily life, class divisions",
    "rules": "detailed mechanics of any supernatural elements, limitations, costs, how they affect the world",
    "history": "relevant historical events that shaped the world",
    "technology": "what technology exists and how it affects daily life",
    "geography": "climate, terrain, how geography affects culture and story"
  }
}

CRITICAL REQUIREMENTS:
- WRITE THE ACTUAL STORY: You must write out scenes, events, and actions as if narrating the story. Do NOT write summaries like "a twist happens" or "characters develop relationships." Instead, write the actual scenes showing these things happening.
- Show, don't tell: Write specific scenes with actions, dialogue, and events. Include what characters say, do, think, and feel in specific moments.
- Subplots must be fully written: For each subplot, write out the complete scenes showing what happens, who is involved, what they do, and how it connects to the main plot. Don't just mention that a subplot exists - write it out.
- Plot twists must be actual scenes: Write out the twist as it happens. Include the revelation moment, character reactions, dialogue, and immediate consequences. Show the twist happening, don't just say one occurs.
- Relationships must be shown through scenes: Write specific scenes showing relationship dynamics. Include actual conversations, conflicts, emotional moments, and interactions. Show how relationships evolve through scenes, not just describe the evolution.
- Character development must be shown: Write specific scenes showing characters growing, making mistakes, and learning. Include their actions, thoughts, dialogue, and the consequences of their choices. Show the transformation happening.
- Each plot section should be 400-600 words minimum to fully develop scenes and events
- Include dialogue snippets, specific actions, sensory details, and character reactions
- Write in a narrative style as if telling the story, not summarizing it
- Make plot arcs extremely detailed with specific scenes, not vague descriptions
- Each character should have a complete arc with clear beginning, middle, and end states shown through scenes
- World building should be immersive with sensory details and specific examples woven into scenes`;
    }

    buildRefinementPrompt(refinement) {
        const context = this.conversationHistory.length > 0 
            ? `Previous conversation context: ${this.conversationHistory.slice(-3).join(' ')}`
            : '';

        return `You are continuing to develop a story. The user wants to refine or expand on the current story.

CURRENT STORY CONTEXT:
${JSON.stringify(this.currentStory, null, 2)}

USER'S REFINEMENT REQUEST: "${refinement}"

${context}

Please update the story based on the user's request. Maintain consistency with the existing story while incorporating the requested changes. Return the updated story in the same JSON format as before.

If the user is asking for clarification or has questions, provide helpful responses while maintaining the story structure.`;
    }

    async callChatGPT(prompt) {
        // Add to conversation history
        this.conversationHistory.push(prompt);

        const apiKey = this.getApiKey();
        if (!apiKey) {
            throw new Error('API key not found');
        }

        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: 'gpt-3.5-turbo',
                messages: [
                    {
                        role: 'system',
                        content: 'You are a creative story expansion assistant. Always respond with valid JSON in the requested format. When writing plot arcs, you must WRITE THE ACTUAL STORY with specific scenes, dialogue, and events. Do NOT write summaries - write out what happens as if narrating the story. Show subplots, twists, and relationships through actual scenes, not just descriptions.'
                    },
                    {
                        role: 'user',
                        content: prompt
                    }
                ],
                max_tokens: 4000,
                temperature: 0.8
            })
        });

        if (!response.ok) {
            throw new Error(`API request failed: ${response.status}`);
        }

        const data = await response.json();
        const content = data.choices[0].message.content;
        
        // Add response to conversation history
        this.conversationHistory.push(content);

        try {
            return JSON.parse(content);
        } catch (error) {
            // If JSON parsing fails, try to extract JSON from the response
            const jsonMatch = content.match(/\{[\s\S]*\}/);
            if (jsonMatch) {
                return JSON.parse(jsonMatch[0]);
            }
            throw new Error('Invalid JSON response from ChatGPT');
        }
    }

    getApiKey() {
        // Check if API key is stored in localStorage
        let apiKey = localStorage.getItem('openai_api_key');
        
        if (!apiKey) {
            // Prompt user for API key
            apiKey = prompt('Please enter your OpenAI API key:');
            if (apiKey) {
                localStorage.setItem('openai_api_key', apiKey);
            }
        }
        
        return apiKey;
    }

    displayStory(story) {
        this.displayTitle(story.title);
        this.displayCharacters(story.characters);
        this.displayPlotArcs(story.plotArcs);
        this.displayWorldBuilding(story.worldBuilding);
        this.storyContent.style.display = 'block';
    }

    displayTitle(title) {
        this.storyTitleDiv.textContent = title;
    }

    displayCharacters(characters) {
        this.charactersDiv.innerHTML = '';
        characters.forEach(character => {
            const characterCard = document.createElement('div');
            characterCard.className = 'character-card';
            
            let characterHTML = `<h3>${character.name} (${character.age})</h3>`;
            
            if (character.physicalDescription) {
                characterHTML += `<p><strong>Physical Description:</strong> ${character.physicalDescription}</p>`;
            }
            
            characterHTML += `<p><strong>Traits:</strong> ${character.traits || 'N/A'}</p>`;
            
            if (character.backstory) {
                characterHTML += `<p><strong>Backstory:</strong> ${character.backstory}</p>`;
            }
            
            if (character.motivations) {
                characterHTML += `<p><strong>Motivations:</strong> ${character.motivations}</p>`;
            }
            
            if (character.goals) {
                characterHTML += `<p><strong>Goals:</strong> ${character.goals}</p>`;
            }
            
            if (character.internalConflicts) {
                characterHTML += `<p><strong>Internal Conflicts:</strong> ${character.internalConflicts}</p>`;
            }
            
            if (character.externalConflicts) {
                characterHTML += `<p><strong>External Conflicts:</strong> ${character.externalConflicts}</p>`;
            }
            
            // Fallback for old format
            if (character.conflicts && !character.internalConflicts) {
                characterHTML += `<p><strong>Conflicts:</strong> ${character.conflicts}</p>`;
            }
            
            if (character.characterArc) {
                characterHTML += `<p><strong>Character Arc:</strong> ${character.characterArc}</p>`;
            }
            
            if (character.relationships) {
                characterHTML += `<p><strong>Relationships:</strong> ${character.relationships}</p>`;
            }
            
            if (character.strengths) {
                characterHTML += `<p><strong>Strengths:</strong> ${character.strengths}</p>`;
            }
            
            if (character.flaws) {
                characterHTML += `<p><strong>Flaws:</strong> ${character.flaws}</p>`;
            }
            
            if (character.skills) {
                characterHTML += `<p><strong>Skills & Abilities:</strong> ${character.skills}</p>`;
            }
            
            if (character.secrets) {
                characterHTML += `<p><strong>Secrets:</strong> ${character.secrets}</p>`;
            }
            
            if (character.voice) {
                characterHTML += `<p><strong>Voice & Mannerisms:</strong> ${character.voice}</p>`;
            }
            
            characterCard.innerHTML = characterHTML;
            this.charactersDiv.appendChild(characterCard);
        });
    }

    displayPlotArcs(plotArcs) {
        this.plotArcsDiv.innerHTML = '';
        
        // Helper function to convert plot arc to string
        const formatPlotArc = (arc) => {
            if (!arc) return 'No content generated.';
            if (typeof arc === 'string') return arc;
            if (typeof arc === 'object') {
                // If it's an object, try to extract text or stringify it
                if (arc.text) return arc.text;
                if (arc.content) return arc.content;
                if (arc.description) return arc.description;
                // If it has multiple properties, combine them
                const parts = [];
                for (const key in arc) {
                    if (typeof arc[key] === 'string') {
                        parts.push(`${key}: ${arc[key]}`);
                    }
                }
                return parts.length > 0 ? parts.join('\n\n') : JSON.stringify(arc, null, 2);
            }
            return String(arc);
        };
        
        const beginningCard = document.createElement('div');
        beginningCard.className = 'plot-card';
        beginningCard.innerHTML = `
            <h3>🌅 Beginning</h3>
            <p>${formatPlotArc(plotArcs.beginning)}</p>
        `;
        
        const middleCard = document.createElement('div');
        middleCard.className = 'plot-card';
        middleCard.innerHTML = `
            <h3>⚡ Middle</h3>
            <p>${formatPlotArc(plotArcs.middle)}</p>
        `;
        
        const endCard = document.createElement('div');
        endCard.className = 'plot-card';
        endCard.innerHTML = `
            <h3>🎯 End</h3>
            <p>${formatPlotArc(plotArcs.end)}</p>
        `;
        
        this.plotArcsDiv.appendChild(beginningCard);
        this.plotArcsDiv.appendChild(middleCard);
        this.plotArcsDiv.appendChild(endCard);
    }

    displayWorldBuilding(worldBuilding) {
        this.worldBuildingDiv.innerHTML = '';
        
        const locationsCard = document.createElement('div');
        locationsCard.className = 'world-card';
        locationsCard.innerHTML = `<h3>🏰 Locations</h3>`;
        
        // Handle locations as array or string (for backward compatibility)
        if (Array.isArray(worldBuilding.locations)) {
            if (worldBuilding.locations.length > 0) {
                worldBuilding.locations.forEach(location => {
                    const locationItem = document.createElement('div');
                    locationItem.className = 'location-item';
                    locationItem.innerHTML = `
                        <h4>${location.name || 'Unnamed Location'}</h4>
                        <p>${location.description || location}</p>
                    `;
                    locationsCard.appendChild(locationItem);
                });
            } else {
                locationsCard.innerHTML += `<p>N/A</p>`;
            }
        } else if (worldBuilding.locations) {
            // Backward compatibility: if it's a string, display it as is
            locationsCard.innerHTML += `<p>${worldBuilding.locations}</p>`;
        } else {
            locationsCard.innerHTML += `<p>N/A</p>`;
        }
        
        const societyCard = document.createElement('div');
        societyCard.className = 'world-card';
        societyCard.innerHTML = `
            <h3>👥 Society & Culture</h3>
            <p>${worldBuilding.society || 'N/A'}</p>
        `;
        
        const rulesCard = document.createElement('div');
        rulesCard.className = 'world-card';
        rulesCard.innerHTML = `
            <h3>⚖️ Rules & Systems</h3>
            <p>${worldBuilding.rules || 'N/A'}</p>
        `;
        
        this.worldBuildingDiv.appendChild(locationsCard);
        this.worldBuildingDiv.appendChild(societyCard);
        this.worldBuildingDiv.appendChild(rulesCard);
        
        // Add additional world building sections if they exist
        if (worldBuilding.history) {
            const historyCard = document.createElement('div');
            historyCard.className = 'world-card';
            historyCard.innerHTML = `
                <h3>📜 History</h3>
                <p>${worldBuilding.history}</p>
            `;
            this.worldBuildingDiv.appendChild(historyCard);
        }
        
        if (worldBuilding.technology) {
            const technologyCard = document.createElement('div');
            technologyCard.className = 'world-card';
            technologyCard.innerHTML = `
                <h3>🔧 Technology</h3>
                <p>${worldBuilding.technology}</p>
            `;
            this.worldBuildingDiv.appendChild(technologyCard);
        }
        
        if (worldBuilding.geography) {
            const geographyCard = document.createElement('div');
            geographyCard.className = 'world-card';
            geographyCard.innerHTML = `
                <h3>🗺️ Geography</h3>
                <p>${worldBuilding.geography}</p>
            `;
            this.worldBuildingDiv.appendChild(geographyCard);
        }
    }

    showLoading() {
        this.loading.style.display = 'block';
        this.storyContent.style.display = 'none';
        this.expandBtn.disabled = true;
        this.refineBtn.disabled = true;
    }

    hideLoading() {
        this.loading.style.display = 'none';
        this.expandBtn.disabled = false;
        this.refineBtn.disabled = false;
    }

    // Multimedia generation methods
    async generateConceptArt() {
        if (!this.currentStory) {
            alert('Please expand a story first!');
            return;
        }

        this.setMultimediaButtonsDisabled(true);
        this.showMultimediaLoading('Generating concept art...');

        try {
            const prompt = this.buildConceptArtPrompt();
            const imageUrl = await this.generateImage(prompt);
            this.addMediaItem('Concept Art', imageUrl, 'Visual representation of the story world');
        } catch (error) {
            this.showError('Failed to generate concept art. Please try again.');
            console.error('Error generating concept art:', error);
        } finally {
            this.setMultimediaButtonsDisabled(false);
            this.hideMultimediaLoading();
        }
    }

    async generateCharacterPortraits() {
        if (!this.currentStory || !this.currentStory.characters) {
            alert('Please expand a story with characters first!');
            return;
        }

        this.setMultimediaButtonsDisabled(true);
        this.showMultimediaLoading('Generating character portraits...');

        try {
            for (const character of this.currentStory.characters) {
                const prompt = this.buildCharacterPortraitPrompt(character);
                const imageUrl = await this.generateImage(prompt);
                this.addMediaItem(`${character.name} Portrait`, imageUrl, `${character.name} - ${character.traits}`);
            }
        } catch (error) {
            this.showError('Failed to generate character portraits. Please try again.');
            console.error('Error generating character portraits:', error);
        } finally {
            this.setMultimediaButtonsDisabled(false);
            this.hideMultimediaLoading();
        }
    }

    async generateMoodBoard() {
        if (!this.currentStory) {
            alert('Please expand a story first!');
            return;
        }

        this.setMultimediaButtonsDisabled(true);
        this.showMultimediaLoading('Generating mood board...');

        try {
            const prompt = this.buildMoodBoardPrompt();
            const imageUrl = await this.generateImage(prompt);
            this.addMediaItem('Mood Board', imageUrl, 'Atmospheric visual collection representing the story mood');
        } catch (error) {
            this.showError('Failed to generate mood board. Please try again.');
            console.error('Error generating mood board:', error);
        } finally {
            this.setMultimediaButtonsDisabled(false);
            this.hideMultimediaLoading();
        }
    }

    buildConceptArtPrompt() {
        const world = this.currentStory.worldBuilding;
        const plot = this.currentStory.plotArcs;
        
        return `Create a detailed concept art illustration for a story. 
        Setting: ${world.locations}
        Atmosphere: ${world.society}
        Style: Digital art, cinematic lighting, detailed environment
        Focus: Main setting or key location from the story
        Mood: Reflecting the story's tone and atmosphere
        CRITICAL: Absolutely no text, no letters, no words, no writing, no signs, no labels, no captions, no typography, no readable characters of any kind should appear anywhere in this image. This is a pure visual illustration only.`;
    }

    buildCharacterPortraitPrompt(character) {
        const physicalDesc = character.physicalDescription || 'character appearance not specified';
        return `Create a detailed character portrait illustration.
        Character: ${character.name}, ${character.age}
        Physical Description: ${physicalDesc}
        Style: Digital art, character design, detailed facial features and physical appearance
        Background: Simple, not distracting from the character
        CRITICAL: Absolutely no text, no letters, no words, no writing, no signs, no labels, no captions, no typography, no readable characters of any kind should appear anywhere in this image. This is a pure visual illustration only.`;
    }

    buildMoodBoardPrompt() {
        const world = this.currentStory.worldBuilding;
        const plot = this.currentStory.plotArcs;
        
        return `Create a mood board collage for a story.
        Elements: ${world.locations}, ${world.society}
        Style: Collage of atmospheric images, color palette, textures
        Mood: Capturing the emotional tone and visual style of the story
        Composition: Multiple small images arranged artistically
        CRITICAL: Absolutely no text, no letters, no words, no writing, no signs, no labels, no captions, no typography, no readable characters of any kind should appear anywhere in this image. This is a pure visual illustration only.`;
    }

    async generateImage(prompt) {
        const apiKey = this.getApiKey();
        if (!apiKey) {
            throw new Error('API key not found');
        }

        const response = await fetch('https://api.openai.com/v1/images/generations', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${apiKey}`
            },
            body: JSON.stringify({
                model: 'dall-e-3',
                prompt: prompt,
                n: 1,
                size: '1024x1024',
                quality: 'standard'
            })
        });

        if (!response.ok) {
            throw new Error(`Image generation failed: ${response.status}`);
        }

        const data = await response.json();
        return data.data[0].url;
    }

    addMediaItem(title, imageUrl, description) {
        const mediaItem = document.createElement('div');
        mediaItem.className = 'media-item';
        mediaItem.innerHTML = `
            <h4>${title}</h4>
            <img src="${imageUrl}" alt="${title}" loading="lazy">
            <p>${description}</p>
        `;
        this.multimediaGallery.appendChild(mediaItem);
    }

    setMultimediaButtonsDisabled(disabled) {
        this.generateConceptArtBtn.disabled = disabled;
        this.generateCharacterPortraitsBtn.disabled = disabled;
        this.generateMoodBoardBtn.disabled = disabled;
    }

    showMultimediaLoading(message) {
        const loadingDiv = document.createElement('div');
        loadingDiv.className = 'media-loading';
        loadingDiv.innerHTML = `
            <div class="spinner"></div>
            <span>${message}</span>
        `;
        this.multimediaGallery.appendChild(loadingDiv);
    }

    hideMultimediaLoading() {
        const loadingDiv = this.multimediaGallery.querySelector('.media-loading');
        if (loadingDiv) {
            loadingDiv.remove();
        }
    }

    // Export methods
    async exportAsPDF() {
        if (!this.currentStory) {
            alert('Please expand a story first!');
            return;
        }

        this.setExportButtonsDisabled(true);
        this.showExportLoading('Generating PDF...');

        try {
            const { jsPDF } = window.jspdf;
            const doc = new jsPDF();
            
            // Set up the document
            let yPosition = 20;
            const pageWidth = doc.internal.pageSize.getWidth();
            const margin = 20;
            const contentWidth = pageWidth - (margin * 2);
            
            // Title
            const title = this.generateStoryTitle();
            doc.setFontSize(20);
            doc.setFont(undefined, 'bold');
            doc.text(title, margin, yPosition);
            yPosition += 15;
            
            // Story Seed
            const storySeed = this.storySeedInput.value.trim();
            doc.setFontSize(12);
            doc.setFont(undefined, 'italic');
            doc.text(`Story Seed: "${storySeed}"`, margin, yPosition);
            yPosition += 20;
            
            // Synopsis
            yPosition = this.addSectionToPDF(doc, 'Synopsis', this.generateSynopsis(), yPosition, margin, contentWidth);
            
            // Characters
            yPosition = this.addCharactersToPDF(doc, yPosition, margin, contentWidth);
            
            // Plot Arcs
            yPosition = this.addPlotArcsToPDF(doc, yPosition, margin, contentWidth);
            
            // World Building
            yPosition = this.addWorldBuildingToPDF(doc, yPosition, margin, contentWidth);
            
            // Add images if available
            await this.addImagesToPDF(doc, yPosition, margin, contentWidth);
            
            // Save the PDF
            const fileName = `${title.replace(/[^a-zA-Z0-9]/g, '_')}.pdf`;
            doc.save(fileName);
            
        } catch (error) {
            this.showError('Failed to generate PDF. Please try again.');
            console.error('Error generating PDF:', error);
        } finally {
            this.setExportButtonsDisabled(false);
            this.hideExportLoading();
        }
    }

    exportAsMarkdown() {
        if (!this.currentStory) {
            alert('Please expand a story first!');
            return;
        }

        try {
            const markdown = this.generateMarkdownContent();
            const blob = new Blob([markdown], { type: 'text/markdown' });
            const url = URL.createObjectURL(blob);
            
            const a = document.createElement('a');
            a.href = url;
            a.download = `${this.generateStoryTitle().replace(/[^a-zA-Z0-9]/g, '_')}.md`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            
        } catch (error) {
            this.showError('Failed to generate Markdown file. Please try again.');
            console.error('Error generating Markdown:', error);
        }
    }

    generateStoryTitle() {
        // Use the generated title from the story, fallback to story seed if not available
        if (this.currentStory && this.currentStory.title) {
            return this.currentStory.title;
        }
        const originalSeed = this.storySeedInput.value.trim();
        return originalSeed.charAt(0).toUpperCase() + originalSeed.slice(1);
    }

    generateSynopsis() {
        const plot = this.currentStory.plotArcs;
        return `${plot.beginning} ${plot.middle} ${plot.end}`;
    }

    addSectionToPDF(doc, title, content, yPosition, margin, contentWidth) {
        // Check if we need a new page
        if (yPosition > 250) {
            doc.addPage();
            yPosition = 20;
        }
        
        // Section title
        doc.setFontSize(14);
        doc.setFont(undefined, 'bold');
        doc.text(title, margin, yPosition);
        yPosition += 10;
        
        // Section content
        doc.setFontSize(10);
        doc.setFont(undefined, 'normal');
        const lines = doc.splitTextToSize(content, contentWidth);
        doc.text(lines, margin, yPosition);
        yPosition += (lines.length * 5) + 10;
        
        return yPosition;
    }

    addCharactersToPDF(doc, yPosition, margin, contentWidth) {
        if (yPosition > 200) {
            doc.addPage();
            yPosition = 20;
        }
        
        doc.setFontSize(14);
        doc.setFont(undefined, 'bold');
        doc.text('Characters', margin, yPosition);
        yPosition += 10;
        
        doc.setFontSize(10);
        doc.setFont(undefined, 'normal');
        
        this.currentStory.characters.forEach(character => {
            if (yPosition > 200) {
                doc.addPage();
                yPosition = 20;
            }
            
            let characterText = `${character.name} (${character.age})\n`;
            if (character.physicalDescription) {
                characterText += `Physical Description: ${character.physicalDescription}\n`;
            }
            characterText += `Traits: ${character.traits || 'N/A'}\n`;
            if (character.backstory) {
                characterText += `Backstory: ${character.backstory}\n`;
            }
            if (character.motivations) {
                characterText += `Motivations: ${character.motivations}\n`;
            }
            if (character.goals) {
                characterText += `Goals: ${character.goals}\n`;
            }
            if (character.internalConflicts) {
                characterText += `Internal Conflicts: ${character.internalConflicts}\n`;
            }
            if (character.externalConflicts) {
                characterText += `External Conflicts: ${character.externalConflicts}\n`;
            }
            if (character.conflicts && !character.internalConflicts) {
                characterText += `Conflicts: ${character.conflicts}\n`;
            }
            if (character.characterArc) {
                characterText += `Character Arc: ${character.characterArc}\n`;
            }
            if (character.relationships) {
                characterText += `Relationships: ${character.relationships}\n`;
            }
            if (character.strengths) {
                characterText += `Strengths: ${character.strengths}\n`;
            }
            if (character.flaws) {
                characterText += `Flaws: ${character.flaws}\n`;
            }
            if (character.skills) {
                characterText += `Skills & Abilities: ${character.skills}\n`;
            }
            if (character.secrets) {
                characterText += `Secrets: ${character.secrets}\n`;
            }
            if (character.voice) {
                characterText += `Voice & Mannerisms: ${character.voice}\n`;
            }
            characterText += '\n';
            
            const lines = doc.splitTextToSize(characterText, contentWidth);
            doc.text(lines, margin, yPosition);
            yPosition += (lines.length * 5) + 10;
        });
        
        return yPosition;
    }

    addPlotArcsToPDF(doc, yPosition, margin, contentWidth) {
        yPosition = this.addSectionToPDF(doc, 'Plot Arcs', '', yPosition, margin, contentWidth);
        
        const plot = this.currentStory.plotArcs;
        const plotSections = [
            { title: 'Beginning', content: plot.beginning },
            { title: 'Middle', content: plot.middle },
            { title: 'End', content: plot.end }
        ];
        
        plotSections.forEach(section => {
            yPosition = this.addSectionToPDF(doc, section.title, section.content, yPosition, margin, contentWidth);
        });
        
        return yPosition;
    }

    addWorldBuildingToPDF(doc, yPosition, margin, contentWidth) {
        const world = this.currentStory.worldBuilding;
        
        // Handle Locations as array or string (for backward compatibility)
        if (yPosition > 200) {
            doc.addPage();
            yPosition = 20;
        }
        
        doc.setFontSize(14);
        doc.setFont(undefined, 'bold');
        doc.text('Locations', margin, yPosition);
        yPosition += 10;
        
        doc.setFontSize(10);
        doc.setFont(undefined, 'normal');
        
        if (Array.isArray(world.locations) && world.locations.length > 0) {
            world.locations.forEach(location => {
                if (yPosition > 250) {
                    doc.addPage();
                    yPosition = 20;
                }
                const locationName = location.name || 'Unnamed Location';
                const locationDesc = location.description || location || 'No description';
                const locationText = `${locationName}\n${locationDesc}\n\n`;
                const lines = doc.splitTextToSize(locationText, contentWidth);
                doc.text(lines, margin, yPosition);
                yPosition += (lines.length * 5) + 10;
            });
        } else if (world.locations) {
            // Backward compatibility: if it's a string
            const lines = doc.splitTextToSize(world.locations, contentWidth);
            doc.text(lines, margin, yPosition);
            yPosition += (lines.length * 5) + 10;
        } else {
            doc.text('N/A', margin, yPosition);
            yPosition += 15;
        }
        
        const worldSections = [
            { title: 'Society & Culture', content: world.society },
            { title: 'Rules & Systems', content: world.rules }
        ];
        
      
        if (world.history) {
            worldSections.push({ title: 'History', content: world.history });
        }
        if (world.technology) {
            worldSections.push({ title: 'Technology', content: world.technology });
        }
        if (world.geography) {
            worldSections.push({ title: 'Geography', content: world.geography });
        }
        
        worldSections.forEach(section => {
            if (section.content) {
                yPosition = this.addSectionToPDF(doc, section.title, section.content, yPosition, margin, contentWidth);
            }
        });
        
        return yPosition;
    }

    async addImagesToPDF(doc, yPosition, margin, contentWidth) {
        const images = this.multimediaGallery.querySelectorAll('img');
        if (images.length === 0) return yPosition;
        
        // Add section header
        if (yPosition > 200) {
            doc.addPage();
            yPosition = 20;
        }
        
        doc.setFontSize(14);
        doc.setFont(undefined, 'bold');
        doc.text('Multimedia Assets', margin, yPosition);
        yPosition += 15;
        
        for (const img of images) {
            if (yPosition > 250) {
                doc.addPage();
                yPosition = 20;
            }
            
            const title = img.closest('.media-item').querySelector('h4').textContent;
            const imgUrl = img.src;
            
            // Add image title
            doc.setFontSize(12);
            doc.setFont(undefined, 'bold');
            doc.text(title, margin, yPosition);
            yPosition += 10;
            
            // Add image URL as clickable link
            doc.setFontSize(9);
            doc.setFont(undefined, 'normal');
            doc.setTextColor(0, 0, 255);
            const urlText = 'Image URL: ' + imgUrl;
            const urlLines = doc.splitTextToSize(urlText, contentWidth);
            
            // Add clickable link
            try {
                urlLines.forEach((line, index) => {
                    const lineY = yPosition + (index * 5);
                    doc.text(line, margin, lineY);
                    // Add link annotation
                    try {
                        doc.link(margin, lineY - 5, doc.getTextWidth(line), 5, { url: imgUrl });
                    } catch (linkError) {
                        // If link method doesn't work, just show text
                        console.log('Link method not available, showing plain text');
                    }
                });
            } catch (error) {
                // If link method doesn't work, just show text
                doc.text(urlLines, margin, yPosition);
            }
            
            doc.setTextColor(0, 0, 0);
            yPosition += (urlLines.length * 5) + 15;
        }
        
        return yPosition;
    }

    generateMarkdownContent() {
        const title = this.generateStoryTitle();
        const synopsis = this.generateSynopsis();
        const storySeed = this.storySeedInput.value.trim();
        
        let markdown = `# ${title}\n\n`;
        markdown += `*Story Seed: "${storySeed}"*\n\n`;
        markdown += `## Synopsis\n\n${synopsis}\n\n`;
        
        // Characters
        markdown += `## Characters\n\n`;
        this.currentStory.characters.forEach(character => {
            markdown += `### ${character.name} (${character.age})\n\n`;
            if (character.physicalDescription) {
                markdown += `**Physical Description:** ${character.physicalDescription}\n\n`;
            }
            markdown += `**Traits:** ${character.traits || 'N/A'}\n\n`;
            if (character.backstory) {
                markdown += `**Backstory:** ${character.backstory}\n\n`;
            }
            if (character.motivations) {
                markdown += `**Motivations:** ${character.motivations}\n\n`;
            }
            if (character.goals) {
                markdown += `**Goals:** ${character.goals}\n\n`;
            }
            if (character.internalConflicts) {
                markdown += `**Internal Conflicts:** ${character.internalConflicts}\n\n`;
            }
            if (character.externalConflicts) {
                markdown += `**External Conflicts:** ${character.externalConflicts}\n\n`;
            }
            if (character.conflicts && !character.internalConflicts) {
                markdown += `**Conflicts:** ${character.conflicts}\n\n`;
            }
            if (character.characterArc) {
                markdown += `**Character Arc:** ${character.characterArc}\n\n`;
            }
            if (character.relationships) {
                markdown += `**Relationships:** ${character.relationships}\n\n`;
            }
            if (character.strengths) {
                markdown += `**Strengths:** ${character.strengths}\n\n`;
            }
            if (character.flaws) {
                markdown += `**Flaws:** ${character.flaws}\n\n`;
            }
            if (character.skills) {
                markdown += `**Skills & Abilities:** ${character.skills}\n\n`;
            }
            if (character.secrets) {
                markdown += `**Secrets:** ${character.secrets}\n\n`;
            }
            if (character.voice) {
                markdown += `**Voice & Mannerisms:** ${character.voice}\n\n`;
            }
        });
        
        // Plot Arcs
        markdown += `## Plot Arcs\n\n`;
        markdown += `### Beginning\n\n${this.currentStory.plotArcs.beginning}\n\n`;
        markdown += `### Middle\n\n${this.currentStory.plotArcs.middle}\n\n`;
        markdown += `### End\n\n${this.currentStory.plotArcs.end}\n\n`;
        
        // World Building
        markdown += `## World Building\n\n`;
        if (this.currentStory.worldBuilding.locations) {
            markdown += `### Locations\n\n`;
            if (Array.isArray(this.currentStory.worldBuilding.locations)) {
                if (this.currentStory.worldBuilding.locations.length > 0) {
                    this.currentStory.worldBuilding.locations.forEach(location => {
                        const locationName = location.name || 'Unnamed Location';
                        const locationDesc = location.description || location || 'No description';
                        markdown += `#### ${locationName}\n\n${locationDesc}\n\n`;
                    });
                } else {
                    markdown += `N/A\n\n`;
                }
            } else {
                // Backward compatibility: if it's a string
                markdown += `${this.currentStory.worldBuilding.locations}\n\n`;
            }
        }
        if (this.currentStory.worldBuilding.society) {
            markdown += `### Society & Culture\n\n${this.currentStory.worldBuilding.society}\n\n`;
        }
        if (this.currentStory.worldBuilding.rules) {
            markdown += `### Rules & Systems\n\n${this.currentStory.worldBuilding.rules}\n\n`;
        }
        if (this.currentStory.worldBuilding.history) {
            markdown += `### History\n\n${this.currentStory.worldBuilding.history}\n\n`;
        }
        if (this.currentStory.worldBuilding.technology) {
            markdown += `### Technology\n\n${this.currentStory.worldBuilding.technology}\n\n`;
        }
        if (this.currentStory.worldBuilding.geography) {
            markdown += `### Geography\n\n${this.currentStory.worldBuilding.geography}\n\n`;
        }
        
        // Images
        const images = this.multimediaGallery.querySelectorAll('img');
        if (images.length > 0) {
            markdown += `## Multimedia Assets\n\n`;
            images.forEach(img => {
                const title = img.closest('.media-item').querySelector('h4').textContent;
                const description = img.closest('.media-item').querySelector('p').textContent;
                markdown += `### ${title}\n\n`;
                markdown += `![${title}](${img.src})\n\n`;
                markdown += `${description}\n\n`;
            });
        }
        
        return markdown;
    }

    setExportButtonsDisabled(disabled) {
        this.exportPdfBtn.disabled = disabled;
        this.exportMarkdownBtn.disabled = disabled;
    }

    showExportLoading(message) {
        // Create a simple loading indicator
        const loadingDiv = document.createElement('div');
        loadingDiv.className = 'export-loading';
        loadingDiv.innerHTML = `
            <div class="spinner"></div>
            <span>${message}</span>
        `;
        loadingDiv.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: white;
            padding: 20px;
            border-radius: 10px;
            box-shadow: 0 10px 30px rgba(0,0,0,0.3);
            z-index: 1000;
            display: flex;
            align-items: center;
            gap: 15px;
        `;
        document.body.appendChild(loadingDiv);
    }

    hideExportLoading() {
        const loadingDiv = document.querySelector('.export-loading');
        if (loadingDiv) {
            loadingDiv.remove();
        }
    }

    showError(message) {
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error';
        errorDiv.textContent = message;
        
        // Insert error at the top of the container
        const container = document.querySelector('.container');
        container.insertBefore(errorDiv, container.children[1]);
        
        // Remove error after 5 seconds
        setTimeout(() => {
            if (errorDiv.parentNode) {
                errorDiv.parentNode.removeChild(errorDiv);
            }
        }, 5000);
    }
}

// Initialize the app when the page loads
document.addEventListener('DOMContentLoaded', () => {
    new StoryExpander();
});
