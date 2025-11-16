/**
 * AI Prompt Optimizer - Backend Server (Refactored & Improved)
 * Transforms vague inputs into production-ready prompts
 * 
 * IMPROVEMENTS:
 * - Enhanced NLP-based topic extraction
 * - Improved scoring with realistic metrics
 * - No duplicate sections in output
 * - Better 5W1H detection (time, duration, boundaries)
 * - Advanced domain detection (AI/ML, branding, productivity)
 * - Passive intent detection ("I need", "I want")
 * - Noun-frequency fallback for domain detection
 * - Clean, consistent output structure
 */

const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

/**
 * ENHANCED CORE OPTIMIZATION ENGINE
 * Intelligent prompt transformation with advanced NLP techniques
 */
class PromptOptimizer {
    
    constructor() {
        // Common stopwords to filter out during topic extraction
        this.stopwords = new Set([
            'a', 'an', 'the', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for',
            'of', 'with', 'by', 'from', 'about', 'as', 'into', 'through', 'during',
            'before', 'after', 'above', 'below', 'between', 'under', 'again', 'further',
            'then', 'once', 'here', 'there', 'when', 'where', 'why', 'how', 'all',
            'both', 'each', 'few', 'more', 'most', 'other', 'some', 'such', 'only',
            'own', 'same', 'so', 'than', 'too', 'very', 'can', 'will', 'just', 'should',
            'is', 'am', 'are', 'was', 'were', 'be', 'been', 'being', 'have', 'has', 'had',
            'do', 'does', 'did', 'make', 'makes', 'made', 'write', 'writes', 'create',
            'creates', 'help', 'helps'
        ]);
        
        // Vague terms that should be filtered from topics
        this.vagueTerms = new Set([
            'something', 'stuff', 'thing', 'things', 'some', 'good', 'nice', 
            'cool', 'great', 'awesome', 'better', 'best', 'quality', 'it', 
            'this', 'that', 'these', 'those'
        ]);
    }
    
    /**
     * Main optimization function
     */
    optimize(input) {
        // Step 1: Analyze the input
        const analysis = this.analyzeInput(input);
        
        // Step 2: Build optimized prompt
        const optimized = this.buildOptimizedPrompt(input, analysis);
        
        // Step 3: Calculate quality score
        const score = this.calculateScore(optimized, input);
        
        return {
            optimized: optimized,
            score: score.overall,
            details: {
                clarity: score.clarity,
                specificity: score.specificity,
                structure: score.structure
            }
        };
    }
    
    /**
     * IMPROVED: Enhanced input analysis with better NLP
     */
    analyzeInput(input) {
        const lowercaseInput = input.toLowerCase();
        
        // Detect vague terms
        const vagueTerms = this.detectVagueTerms(lowercaseInput);
        
        // Detect domain/topic (improved with more categories)
        const domain = this.detectDomain(lowercaseInput, input);
        
        // Detect action/intent (improved with passive detection)
        const action = this.detectAction(lowercaseInput);
        
        // Extract topic (SIGNIFICANTLY IMPROVED)
        const topic = this.extractTopic(input, lowercaseInput);
        
        // Check missing elements (IMPROVED 5W1H)
        const missing = this.detectMissingElements(lowercaseInput);
        
        return {
            vagueTerms,
            domain,
            action,
            topic,
            missing,
            wordCount: input.split(/\s+/).length,
            rawInput: input
        };
    }
    
    /**
     * Detect vague terms that need replacement
     */
    detectVagueTerms(input) {
        const vague = Array.from(this.vagueTerms);
        return vague.filter(term => {
            const regex = new RegExp(`\\b${term}\\b`, 'i');
            return regex.test(input);
        });
    }
    
    /**
     * IMPROVED: Enhanced domain detection with AI/ML, branding, productivity + MULTI-DOMAIN SUPPORT
     */
    detectDomain(lowercaseInput, originalInput) {
        const domainScores = {};
        
        const domains = {
            'technical': {
                keywords: ['code', 'function', 'program', 'api', 'software', 'develop', 
                          'bug', 'debug', 'algorithm', 'database', 'backend', 'frontend',
                          'framework', 'library', 'javascript', 'python', 'java', 'programming'],
                weight: 2
            },
            'ai-ml': {
                keywords: ['ai', 'artificial intelligence', 'machine learning', 'ml', 
                          'neural network', 'deep learning', 'model', 'training', 
                          'dataset', 'prediction', 'classification', 'nlp', 'computer vision',
                          'transformer', 'gpt', 'llm', 'chatbot', 'ai tools'],
                weight: 3
            },
            'design': {
                keywords: ['design', 'ui', 'ux', 'interface', 'layout', 'visual', 'mockup',
                          'logo', 'branding', 'brand identity', 'landing page', 'website design',
                          'graphic', 'typography', 'color scheme', 'wireframe', 'prototype'],
                weight: 2
            },
            'business': {
                keywords: ['business', 'marketing', 'sales', 'strategy', 'plan', 'roi', 
                          'customer', 'revenue', 'profit', 'growth', 'market', 'competition',
                          'stakeholder', 'investment', 'startup', 'entrepreneur'],
                weight: 2
            },
            'creative': {
                keywords: ['write', 'story', 'article', 'blog', 'content', 'creative', 
                          'narrative', 'novel', 'poem', 'essay', 'fiction', 'character',
                          'plot', 'screenplay', 'copywriting'],
                weight: 1.5
            },
            'educational': {
                keywords: ['explain', 'teach', 'learn', 'tutorial', 'guide', 'lesson', 
                          'course', 'education', 'training', 'instruction', 'workshop',
                          'productivity', 'self-help', 'how-to', 'beginner', 'student', 
                          'kids', 'children', 'teenagers', 'youth'],
                weight: 1.5
            },
            'analytical': {
                keywords: ['analyze', 'research', 'data', 'report', 'study', 'investigate',
                          'statistics', 'metrics', 'analysis', 'evaluation', 'assessment',
                          'insights', 'findings', 'trends'],
                weight: 2
            }
        };
        
        // Calculate scores for each domain
        for (const [domain, config] of Object.entries(domains)) {
            let score = 0;
            for (const keyword of config.keywords) {
                if (lowercaseInput.includes(keyword)) {
                    score += config.weight;
                }
            }
            if (score > 0) {
                domainScores[domain] = score;
            }
        }
        
        // NEW: Multi-domain detection - if two domains are close, return hybrid
        if (Object.keys(domainScores).length > 1) {
            const sortedDomains = Object.entries(domainScores)
                .sort((a, b) => b[1] - a[1]);
            
            const topScore = sortedDomains[0][1];
            const secondScore = sortedDomains[1][1];
            
            // If second domain is within 70% of top score, it's a hybrid
            if (secondScore >= topScore * 0.7) {
                const primary = sortedDomains[0][0];
                const secondary = sortedDomains[1][0];
                
                // Return hybrid for specific combinations
                if ((primary === 'ai-ml' && secondary === 'design') || 
                    (primary === 'design' && secondary === 'ai-ml')) {
                    return 'ai-ml-design'; // New hybrid domain
                }
                if ((primary === 'technical' && secondary === 'ai-ml') || 
                    (primary === 'ai-ml' && secondary === 'technical')) {
                    return 'ai-ml'; // AI-ML takes priority
                }
            }
            
            // Otherwise return highest scoring domain
            return sortedDomains[0][0];
        }
        
        // If only one domain, return it
        if (Object.keys(domainScores).length === 1) {
            return Object.keys(domainScores)[0];
        }
        
        // IMPROVED FALLBACK: Noun frequency analysis
        const nouns = this.extractNouns(originalInput);
        if (nouns.length > 0) {
            // Check if nouns suggest a domain
            const nounText = nouns.join(' ').toLowerCase();
            for (const [domain, config] of Object.entries(domains)) {
                for (const keyword of config.keywords) {
                    if (nounText.includes(keyword)) {
                        return domain;
                    }
                }
            }
        }
        
        return 'general';
    }
    
    /**
     * IMPROVED: Detect action/intent with passive voice support
     */
    detectAction(input) {
        // Active voice actions
        const actions = {
            'write': ['write', 'compose', 'draft', 'author'],
            'create': ['create', 'make', 'build', 'generate', 'develop', 'produce', 'design'],
            'explain': ['explain', 'describe', 'clarify', 'elaborate', 'detail'],
            'analyze': ['analyze', 'examine', 'evaluate', 'assess', 'review', 'study'],
            'help': ['help', 'assist', 'support', 'aid']
        };
        
        // Check active voice
        for (const [action, keywords] of Object.entries(actions)) {
            if (keywords.some(keyword => input.includes(keyword))) {
                return action;
            }
        }
        
        // IMPROVED: Detect passive/indirect intent
        if (/\b(i need|i want|can you|could you|would you|please)\b/.test(input)) {
            // Extract what they need/want
            if (/\b(need|want).*\b(explanation|tutorial|guide)\b/.test(input)) {
                return 'explain';
            }
            if (/\b(need|want).*\b(analysis|report|study)\b/.test(input)) {
                return 'analyze';
            }
            return 'create';
        }
        
        // IMPROVED: Positional intent detection (noun-based)
        if (/\b(idea|concept|plan|strategy|design|system|solution)\b/.test(input)) {
            return 'create';
        }
        
        // Default fallback
        return 'create';
    }
    
    /**
     * SIGNIFICANTLY IMPROVED: Advanced topic extraction with NLP techniques + CONTEXT PRESERVATION
     */
    extractTopic(originalInput, lowercaseInput) {
        // Strategy 1: Look for explicit topic indicators
        const patterns = [
            /(?:about|on|regarding|concerning|for)\s+([a-zA-Z0-9\s\-]+?)(?:\s+(?:for|with|that|which|in|to)|[.!?]|$)/i,
            /(?:create|write|make|build|design|develop)\s+(?:a|an|the)?\s*([a-zA-Z0-9\s\-]+?)(?:\s+(?:for|with|that|which|in|to)|[.!?]|$)/i,
        ];
        
        for (const pattern of patterns) {
            const match = originalInput.match(pattern);
            if (match && match[1]) {
                let topic = match[1].trim();
                // Clean the topic
                topic = this.cleanTopic(topic);
                if (topic && topic.length > 2) {
                    return topic;
                }
            }
        }
        
        // Strategy 2: Extract meaningful nouns (multi-word support)
        const nouns = this.extractNouns(originalInput);
        if (nouns.length > 0) {
            const topic = nouns.join(' ');
            if (topic.length > 2) {
                return topic;
            }
        }
        
        // Strategy 3: Extract capitalized words (proper nouns)
        const capitalizedWords = originalInput.match(/\b[A-Z][a-z]+(?:\s+[A-Z][a-z]+)*/g);
        if (capitalizedWords && capitalizedWords.length > 0) {
            return capitalizedWords.join(' ');
        }
        
        // Strategy 4: Extract technical terms or compound nouns
        const technicalTerms = originalInput.match(/\b(?:[a-z]+-[a-z]+|[a-z]+_[a-z]+|\w{4,})\b/gi);
        if (technicalTerms && technicalTerms.length > 0) {
            const filtered = technicalTerms.filter(term => 
                !this.stopwords.has(term.toLowerCase()) && 
                !this.vagueTerms.has(term.toLowerCase())
            );
            if (filtered.length > 0) {
                return filtered.slice(0, 3).join(' ');
            }
        }
        
        // NEW: Strategy 5: Context-aware fallback
        // If topic is too generic (like "project", "thing"), add context
        const genericTerms = ['project', 'thing', 'idea', 'plan', 'system', 'solution'];
        const extractedTopic = nouns.length > 0 ? nouns[0] : null;
        
        if (extractedTopic && genericTerms.includes(extractedTopic.toLowerCase())) {
            // Look for context words around it
            const contextPattern = new RegExp(`(\\w+\\s+)?${extractedTopic}(\\s+\\w+)?`, 'i');
            const contextMatch = originalInput.match(contextPattern);
            if (contextMatch && contextMatch[0]) {
                const contextualTopic = this.cleanTopic(contextMatch[0]);
                if (contextualTopic && contextualTopic.length > extractedTopic.length) {
                    return contextualTopic;
                }
            }
        }
        
        // Final fallback: return null to use domain-specific default
        return null;
    }
    
    /**
     * NEW: Extract meaningful nouns from text
     */
    extractNouns(text) {
        const words = text.split(/\s+/);
        const nouns = [];
        
        for (let i = 0; i < words.length; i++) {
            const word = words[i].toLowerCase().replace(/[^\w\s-]/g, '');
            
            // Skip stopwords and vague terms
            if (this.stopwords.has(word) || this.vagueTerms.has(word)) {
                continue;
            }
            
            // Keep words longer than 2 characters
            if (word.length > 2) {
                // Check for compound nouns (2-3 words)
                if (i < words.length - 1) {
                    const nextWord = words[i + 1].toLowerCase().replace(/[^\w\s-]/g, '');
                    if (!this.stopwords.has(nextWord) && !this.vagueTerms.has(nextWord) && nextWord.length > 2) {
                        const compound = `${word} ${nextWord}`;
                        
                        // Check for 3-word compound
                        if (i < words.length - 2) {
                            const thirdWord = words[i + 2].toLowerCase().replace(/[^\w\s-]/g, '');
                            if (!this.stopwords.has(thirdWord) && !this.vagueTerms.has(thirdWord) && thirdWord.length > 2) {
                                nouns.push(`${compound} ${thirdWord}`);
                                i += 2;
                                continue;
                            }
                        }
                        
                        nouns.push(compound);
                        i++;
                        continue;
                    }
                }
                nouns.push(word);
            }
        }
        
        // Return top 3 most meaningful nouns
        return nouns.slice(0, 3);
    }
    
    /**
     * NEW: Clean extracted topic by removing vague terms
     */
    cleanTopic(topic) {
        let cleaned = topic;
        
        // Remove vague terms
        for (const vague of this.vagueTerms) {
            const regex = new RegExp(`\\b${vague}\\b`, 'gi');
            cleaned = cleaned.replace(regex, '').trim();
        }
        
        // Remove extra whitespace
        cleaned = cleaned.replace(/\s+/g, ' ').trim();
        
        // Remove trailing prepositions
        cleaned = cleaned.replace(/\b(for|with|about|on|in|to|from|by|at)$/i, '').trim();
        
        return cleaned;
    }
    
    /**
     * IMPROVED: Better 5W1H detection with time, duration, boundaries
     */
    detectMissingElements(input) {
        const missing = [];
        
        // What - is output type clear?
        if (!/(write|create|build|generate|make|develop|design|produce|explain|analyze)\s+\w+/.test(input)) {
            missing.push('output_type');
        }
        
        // Who - is audience specified?
        if (!/\b(for|audience|users|readers|students|beginners|professionals|developers|experts|customers|clients|team)\b/.test(input)) {
            missing.push('audience');
        }
        
        // How - is format/style specified?
        if (!/\b(format|style|structure|tone|approach|method|template|framework)\b/.test(input)) {
            missing.push('format');
        }
        
        // IMPROVED: Scope - multiple detection methods
        const hasScope = 
            /\d+\s*(words|pages|lines|items|points|steps|sections|chapters|paragraphs)/.test(input) || // Numeric
            /\d+\s*(minutes|hours|days|weeks|months)/.test(input) || // Time-based
            /\b(short|long|brief|detailed|comprehensive|quick|in-depth|extensive)\b/.test(input) || // Descriptive
            /\b(at least|no more than|under|over|between|around|approximately)\s*\d+/.test(input) || // Boundaries
            /\b(single|double|triple|multiple)\s+(page|paragraph|section)/.test(input); // Quantified
        
        if (!hasScope) {
            missing.push('scope');
        }
        
        // Constraints
        if (!/\b(must|should|need|require|avoid|exclude|include|cannot|don't|do not)\b/.test(input)) {
            missing.push('constraints');
        }
        
        return missing;
    }
    
    /**
     * IMPROVED: Build optimized prompt with no duplicate sections
     */
    buildOptimizedPrompt(originalInput, analysis) {
        const sections = {};
        
        // 1. Main instruction (Action + Topic)
        const action = this.getActionPhrase(analysis.action, analysis.domain);
        const topic = analysis.topic || this.getDefaultTopic(analysis.domain);
        sections.main = `${action} ${topic}`;
        
        // 2. Audience (if missing)
        if (analysis.missing.includes('audience')) {
            const audience = this.getAudienceForDomain(analysis.domain, analysis.rawInput);
            sections.main += ` ${audience}`;
        }
        
        // 3. Format/Structure (if missing) - PREVENT DUPLICATES
        if (analysis.missing.includes('format')) {
            sections.structure = this.getFormatForDomain(analysis.domain);
        }
        
        // 4. Scope/Length (if missing) - PREVENT DUPLICATES
        if (analysis.missing.includes('scope')) {
            sections.scope = this.getScopeForDomain(analysis.domain);
        }
        
        // 5. Constraints (if missing) - PREVENT DUPLICATES
        if (analysis.missing.includes('constraints')) {
            sections.constraints = this.getConstraintsForDomain(analysis.domain);
        }
        
        // 6. Expected Output - PREVENT DUPLICATES
        sections.output = this.getOutputExpectations(analysis.domain);
        
        // Build final prompt with NO DUPLICATES
        let optimized = sections.main;
        
        if (sections.structure) {
            optimized += `\n\n${sections.structure}`;
        }
        
        if (sections.scope) {
            optimized += `\n\n${sections.scope}`;
        }
        
        if (sections.constraints) {
            optimized += `\n\nConstraints:\n${sections.constraints}`;
        }
        
        if (sections.output) {
            optimized += `\n\n${sections.output}`;
        }
        
        return optimized.trim();
    }
    
    /**
     * Get action phrase based on intent and domain
     */
    getActionPhrase(action, domain) {
        const phrases = {
            'technical': {
                'write': 'Write clean, well-documented code for',
                'create': 'Create a production-ready implementation of',
                'explain': 'Provide a technical explanation of',
                'analyze': 'Perform a code analysis of',
                'help': 'Develop a solution for'
            },
            'ai-ml': {
                'write': 'Write a comprehensive overview of',
                'create': 'Create an AI/ML solution for',
                'explain': 'Explain the concepts and applications of',
                'analyze': 'Analyze the performance and capabilities of',
                'help': 'Develop an AI-powered approach to'
            },
            'creative': {
                'write': 'Write a compelling and engaging piece about',
                'create': 'Create original creative content on',
                'explain': 'Craft a narrative explaining',
                'analyze': 'Analyze the creative aspects of',
                'help': 'Develop creative content for'
            },
            'business': {
                'write': 'Write a professional business document about',
                'create': 'Create a comprehensive business strategy for',
                'explain': 'Provide a business analysis of',
                'analyze': 'Conduct a business evaluation of',
                'help': 'Develop a business plan for'
            },
            'educational': {
                'write': 'Write a clear educational explanation of',
                'create': 'Create a comprehensive learning resource about',
                'explain': 'Explain in simple terms',
                'analyze': 'Provide an educational breakdown of',
                'help': 'Create educational material for'
            },
            'design': {
                'write': 'Document the design specifications for',
                'create': 'Design a complete visual solution for',
                'explain': 'Explain the design rationale behind',
                'analyze': 'Evaluate the design effectiveness of',
                'help': 'Create design deliverables for'
            },
            'analytical': {
                'write': 'Write a detailed analytical report on',
                'create': 'Conduct a comprehensive analysis of',
                'explain': 'Explain the analytical findings regarding',
                'analyze': 'Perform an in-depth analysis of',
                'help': 'Develop analytical insights for'
            },
            'general': {
                'write': 'Write a well-structured document about',
                'create': 'Create comprehensive content on',
                'explain': 'Provide a detailed explanation of',
                'analyze': 'Analyze and evaluate',
                'help': 'Develop helpful content for'
            }
        };
        
        return phrases[domain]?.[action] || phrases['general'][action] || phrases['general']['create'];
    }
    
    /**
     * Get default topic if none detected
     */
    getDefaultTopic(domain) {
        const topics = {
            'technical': 'a software solution',
            'ai-ml': 'an AI/ML application',
            'creative': 'an engaging topic',
            'business': 'a business initiative',
            'educational': 'a learning concept',
            'analytical': 'a data-driven analysis',
            'design': 'a visual design solution',
            'general': 'the specified topic'
        };
        
        return topics[domain] || topics['general'];
    }
    
    /**
     * Get audience specification for domain (with age-specific detection)
     */
    getAudienceForDomain(domain, rawInput) {
        // NEW: Age-specific audience detection
        const lowercaseInput = (rawInput || '').toLowerCase();
        
        if (/\b(kids?|children)\b/.test(lowercaseInput)) {
            return 'for children ages 6-12 with age-appropriate language and examples';
        }
        if (/\b(teenagers?|teens?|youth)\b/.test(lowercaseInput)) {
            return 'for teenagers ages 13-18 with relatable examples and engaging tone';
        }
        if (/\b(college|university|students?)\b/.test(lowercaseInput)) {
            return 'for college students with academic context and depth';
        }
        
        // Domain-specific audiences
        const audiences = {
            'technical': 'for software developers with intermediate to advanced technical knowledge',
            'ai-ml': 'for data scientists and ML engineers with practical experience',
            'ai-ml-design': 'for designers and developers interested in AI-powered design tools and solutions',
            'creative': 'for a general adult audience interested in engaging narratives',
            'business': 'for business professionals and stakeholders',
            'educational': 'for learners with beginner to intermediate knowledge',
            'analytical': 'for data analysts and decision-makers',
            'design': 'for designers and product teams',
            'general': 'for a general professional audience'
        };
        
        return audiences[domain] || audiences['general'];
    }
    
    /**
     * Get format specification for domain
     */
    getFormatForDomain(domain) {
        const formats = {
            'technical': 'Structure: Include clear code examples, inline comments, step-by-step explanations, and best practices. Use proper syntax highlighting and error handling.',
            'ai-ml': 'Structure: Include problem definition, approach/methodology, implementation details, model architecture, training process, evaluation metrics, and practical examples.',
            'creative': 'Structure: Use engaging narrative flow, vivid descriptions, clear story arc, and emotional resonance. Include a compelling introduction, developed middle, and satisfying conclusion.',
            'business': 'Structure: Begin with executive summary, followed by detailed analysis, actionable recommendations, and measurable outcomes. Use bullet points, data visualization, and professional formatting.',
            'educational': 'Structure: Start with foundational concepts, build progressively with clear examples, use analogies for complex ideas, and include practice exercises or checkpoints.',
            'analytical': 'Structure: Present methodology, data analysis, findings, statistical significance, and evidence-based conclusions. Include visualizations where appropriate.',
            'design': 'Structure: Include design rationale, user flows, visual mockups, accessibility considerations, and design system integration.',
            'general': 'Structure: Organize with clear sections, logical flow, supporting examples, and actionable takeaways.'
        };
        
        return formats[domain] || formats['general'];
    }
    
    /**
     * Get scope/length specification for domain
     */
    getScopeForDomain(domain) {
        const scopes = {
            'technical': 'Length: 100-200 lines of code with comprehensive documentation, or 800-1200 words if explanatory.',
            'ai-ml': 'Length: 1000-1500 words covering theory, implementation, and practical applications with code examples.',
            'creative': 'Length: 800-1500 words with rich detail and character development.',
            'business': 'Length: 1000-2000 words with executive summary, detailed sections, and appendices.',
            'educational': 'Length: 600-1000 words with clear examples and progressive complexity.',
            'analytical': 'Length: 1200-2000 words with data tables, charts, and statistical analysis.',
            'design': 'Length: 3-5 design iterations with annotations and design specifications.',
            'general': 'Length: 600-1000 words with comprehensive coverage.'
        };
        
        return scopes[domain] || scopes['general'];
    }
    
    /**
     * Get constraints for domain
     */
    getConstraintsForDomain(domain) {
        const constraints = {
            'technical': '- Follow industry best practices and coding standards\n- Include proper error handling and edge cases\n- Add comprehensive inline documentation\n- Ensure code is production-ready and maintainable',
            'ai-ml': '- Use established ML frameworks and libraries\n- Include data preprocessing steps\n- Document hyperparameters and model choices\n- Provide evaluation metrics and performance benchmarks',
            'creative': '- Maintain consistent tone and narrative voice\n- Show, do not just tell\n- Include sensory details and vivid imagery\n- Ensure originality and avoid cliches',
            'business': '- Support all claims with data or credible sources\n- Focus on actionable insights and measurable outcomes\n- Use professional language and formatting\n- Include ROI considerations where applicable',
            'educational': '- Use simple, accessible language\n- Provide concrete real-world examples\n- Build concepts progressively from basic to advanced\n- Avoid unnecessary jargon',
            'analytical': '- Base all conclusions on evidence\n- Clearly state methodology and limitations\n- Use appropriate statistical measures\n- Provide transparent reasoning',
            'design': '- Follow design principles (contrast, alignment, hierarchy, proximity)\n- Consider accessibility standards (WCAG)\n- Ensure responsive design considerations\n- Document design decisions',
            'general': '- Be specific and concrete\n- Maintain clarity and coherence\n- Support claims with examples or evidence\n- Ensure logical flow and organization'
        };
        
        return constraints[domain] || constraints['general'];
    }
    
    /**
     * Get output expectations
     */
    getOutputExpectations(domain) {
        const expectations = {
            'technical': 'Expected Output: Fully functional, tested code with documentation, usage examples, and deployment notes.',
            'ai-ml': 'Expected Output: Complete ML solution with trained model, evaluation results, implementation code, and usage guidelines.',
            'creative': 'Expected Output: Polished, publication-ready content with strong narrative elements and emotional impact.',
            'business': 'Expected Output: Professional document ready for stakeholder presentation with clear recommendations and next steps.',
            'educational': 'Expected Output: Clear, teachable content that builds understanding progressively with verifiable learning outcomes.',
            'analytical': 'Expected Output: Rigorous analysis with clear methodology, findings, and actionable recommendations.',
            'design': 'Expected Output: Complete design deliverables including mockups, specifications, and implementation guidelines.',
            'general': 'Expected Output: Well-organized, comprehensive content that fully addresses the topic with clarity and depth.'
        };
        
        return expectations[domain] || expectations['general'];
    }
    
    /**
     * IMPROVED: Realistic quality scoring based on actual metrics
     */
    calculateScore(optimizedPrompt, originalInput) {
        const lowercasePrompt = optimizedPrompt.toLowerCase();
        const lowercaseOriginal = originalInput.toLowerCase();
        
        // 1. CLARITY SCORE (0-10)
        // Only deduct if vague terms are STILL present in optimized output
        let clarityScore = 10;
        const vagueTermsInOutput = [];
        
        for (const term of this.vagueTerms) {
            const regex = new RegExp(`\\b${term}\\b`, 'i');
            if (regex.test(lowercasePrompt)) {
                vagueTermsInOutput.push(term);
                clarityScore -= 1.5; // Deduct for each vague term
            }
        }
        
        // Deduct for unclear pronouns without context
        const unclearPronouns = (lowercasePrompt.match(/\b(it|this|that|these|those)\b/g) || []).length;
        if (unclearPronouns > 3) {
            clarityScore -= (unclearPronouns - 3) * 0.5;
        }
        
        // Bonus for clear definitions
        if (/\b(specifically|defined as|refers to|means)\b/.test(lowercasePrompt)) {
            clarityScore += 0.5;
        }
        
        clarityScore = Math.max(0, Math.min(10, clarityScore));
        
        // 2. SPECIFICITY SCORE (0-10)
        const wordCount = optimizedPrompt.split(/\s+/).length;
        
        // Count specific elements
        let specificityPoints = 0;
        
        // Numbers and measurements (strong indicator)
        const numbers = (optimizedPrompt.match(/\b\d+(-\d+)?\s*(words|lines|pages|minutes|hours|days|items|points|%|percent)\b/gi) || []).length;
        specificityPoints += Math.min(numbers * 2, 4); // Max 4 points from numbers
        
        // Domain-specific technical terms
        const technicalTerms = (optimizedPrompt.match(/\b(api|framework|algorithm|methodology|architecture|implementation|specification|guidelines?|standards?|metrics?|benchmarks?)\b/gi) || []).length;
        specificityPoints += Math.min(technicalTerms * 0.5, 2); // Max 2 points from technical terms
        
        // Specific descriptors
        const descriptors = (optimizedPrompt.match(/\b(clear|detailed|comprehensive|specific|concrete|explicit|precise|exact|particular)\b/gi) || []).length;
        specificityPoints += Math.min(descriptors * 0.3, 1.5); // Max 1.5 points
        
        // Quoted examples or specific references
        const quotes = (optimizedPrompt.match(/"[^"]+"/g) || []).length;
        specificityPoints += Math.min(quotes * 0.5, 1.5); // Max 1.5 points
        
        // Named entities (capitalized multi-word terms)
        const namedEntities = (optimizedPrompt.match(/\b[A-Z][a-z]+(?:\s+[A-Z][a-z]+)+\b/g) || []).length;
        specificityPoints += Math.min(namedEntities * 0.3, 1); // Max 1 point
        
        const specificityScore = Math.min(specificityPoints, 10);
        
        // 3. STRUCTURE SCORE (0-10)
        let structureScore = 0;
        
        // Has multiple lines/sections
        const lineCount = optimizedPrompt.split('\n').length;
        if (lineCount >= 5) structureScore += 2;
        else if (lineCount >= 3) structureScore += 1;
        
        // Has labeled sections (check for duplicates - should be exactly 1 of each)
        const structureLabel = (optimizedPrompt.match(/\bStructure:/gi) || []).length;
        const constraintsLabel = (optimizedPrompt.match(/\bConstraints:/gi) || []).length;
        const outputLabel = (optimizedPrompt.match(/\bExpected Output:/gi) || []).length;
        const lengthLabel = (optimizedPrompt.match(/\bLength:/gi) || []).length;
        
        // Award points only if exactly 1 of each (no duplicates)
        if (structureLabel === 1) structureScore += 2;
        if (constraintsLabel === 1) structureScore += 2;
        if (outputLabel === 1) structureScore += 2;
        if (lengthLabel === 1) structureScore += 1;
        
        // Penalize duplicates heavily
        if (structureLabel > 1 || constraintsLabel > 1 || outputLabel > 1) {
            structureScore -= 3;
        }
        
        // Has bullet points or numbered lists
        if (/^\s*[-*•]\s/m.test(optimizedPrompt) || /^\s*\d+\.\s/m.test(optimizedPrompt)) {
            structureScore += 1;
        }
        
        // Has proper hierarchical organization
        if (wordCount > 80 && lineCount >= 5) {
            structureScore += 1;
        }
        
        // Bonus for clean, logical flow
        if (optimizedPrompt.includes('\n\n')) {
            structureScore += 1;
        }
        
        structureScore = Math.max(0, Math.min(10, structureScore));
        
        // 4. OVERALL SCORE
        const overallScore = Math.round((clarityScore + specificityScore + structureScore) / 3 * 10) / 10;
        
        return {
            clarity: Math.round(clarityScore * 10) / 10,
            specificity: Math.round(specificityScore * 10) / 10,
            structure: Math.round(structureScore * 10) / 10,
            overall: Math.round(overallScore)
        };
    }
}

// Initialize optimizer
const optimizer = new PromptOptimizer();

/**
 * API Endpoint: /optimize
 * POST request to optimize a prompt
 */
app.post('/optimize', (req, res) => {
    try {
        const { input } = req.body;
        
        // Validate input
        if (!input || typeof input !== 'string' || input.trim().length === 0) {
            return res.status(400).json({
                error: 'Invalid input. Please provide a non-empty string.'
            });
        }
        
        // Optimize the prompt
        const result = optimizer.optimize(input.trim());
        
        // Return optimized result
        res.json(result);
        
    } catch (error) {
        console.error('Error processing request:', error);
        res.status(500).json({
            error: 'Internal server error',
            message: error.message
        });
    }
});

/**
 * Health check endpoint
 */
app.get('/health', (req, res) => {
    res.json({ status: 'OK', message: 'Prompt Optimizer is running' });
});

/**
 * Root endpoint
 */
app.get('/', (req, res) => {
    res.json({
        name: 'AI Prompt Optimizer API',
        version: '2.0.0',
        endpoints: {
            optimize: 'POST /optimize - Optimize a vague prompt',
            health: 'GET /health - Check server status'
        },
        improvements: [
            'Enhanced NLP-based topic extraction',
            'Improved scoring with realistic metrics',
            'No duplicate sections in output',
            'Better 5W1H detection (time, duration, boundaries)',
            'Advanced domain detection (AI/ML, branding, productivity)',
            'Passive intent detection',
            'Noun-frequency fallback for domain detection'
        ]
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`AI Prompt Optimizer server running on http://localhost:${PORT}`);
    console.log(`API endpoint: http://localhost:${PORT}/optimize`);
    console.log(`Version 2.0.0 - Enhanced Intelligence Engine`);
});

module.exports = app;
