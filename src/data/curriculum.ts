export interface Topic {
  id: string;
  title: string;
  description: string;
  type: 'theory' | 'project';
  duration: string; // e.g., "2h", "4h"
  githubUrl?: string;
  resources?: string[];
}

export interface Chapter {
  id: string;
  title: string;
  description: string;
  topics: Topic[];
}

export const curriculum: Chapter[] = [
  {
    id: 'ch-python',
    title: 'Python for AI & ML',
    description: 'Master the core programming language for Artificial Intelligence.',
    topics: [
      {
        id: 'py-basics',
        title: 'Python Fundamentals',
        description: 'Variables, loops, and control structures.',
        type: 'theory',
        duration: '3h'
      },
      {
        id: 'py-ds',
        title: 'Data Structures in Python',
        description: 'Lists, Dictionaries, Sets, and Tuples.',
        type: 'theory',
        duration: '4h'
      },
      {
        id: 'py-numpy',
        title: 'Numerical Computing with NumPy',
        description: 'Efficient array operations and linear algebra.',
        type: 'theory',
        duration: '5h'
      },
      {
        id: 'py-pandas',
        title: 'Data Manipulation with Pandas',
        description: 'Handling datasets and dataframes.',
        type: 'theory',
        duration: '6h'
      },
      {
        id: 'py-proj-analysis',
        title: 'Exploratory Data Analysis Project',
        description: 'Analyze a real-world dataset from Kaggle.',
        type: 'project',
        duration: '8h',
        githubUrl: 'https://github.com/vimaltyagi22/EDA-Project'
      }
    ]
  },
  {
    id: 'ch-math',
    title: 'Mathematics for AI',
    description: 'The foundation of machine learning algorithms.',
    topics: [
      {
        id: 'math-linear-algebra',
        title: 'Linear Algebra',
        description: 'Matrices, Vectors, and Eigenvalues.',
        type: 'theory',
        duration: '10h'
      },
      {
        id: 'math-calculus',
        title: 'Calculus for Optimization',
        description: 'Derivatives, Gradients, and Chain Rule.',
        type: 'theory',
        duration: '8h'
      },
      {
        id: 'math-stats',
        title: 'Probability and Statistics',
        description: 'Distributions, Hypothesis testing, and Bayes theorem.',
        type: 'theory',
        duration: '12h'
      }
    ]
  },
  {
    id: 'ch-ml',
    title: 'Machine Learning Mastery',
    description: 'Supervised, Unsupervised, and Reinforcement Learning.',
    topics: [
      {
        id: 'ml-supervised',
        title: 'Supervised Learning',
        description: 'Regression and Classification algorithms.',
        type: 'theory',
        duration: '15h'
      },
      {
        id: 'ml-unsupervised',
        title: 'Unsupervised Learning',
        description: 'Clustering and Dimensionality Reduction.',
        type: 'theory',
        duration: '10h'
      },
      {
        id: 'ml-proj-housing',
        title: 'Predictive Modeling Project',
        description: 'Advanced Housing Price Prediction using XGBoost.',
        type: 'project',
        duration: '12h',
        githubUrl: 'https://github.com/Kaggle/docker-python'
      }
    ]
  },
  {
    id: 'ch-dl',
    title: 'Deep Learning & Neural Networks',
    description: 'Building brains with silicon.',
    topics: [
      {
        id: 'dl-nn',
        title: 'Neural Network Architectures',
        description: 'MLP, Backpropagation, and Activation Functions.',
        type: 'theory',
        duration: '20h'
      },
      {
        id: 'dl-cnn',
        title: 'Computer Vision with CNNs',
        description: 'Image classification and object detection.',
        type: 'theory',
        duration: '25h'
      },
      {
        id: 'dl-rnn-transformers',
        title: 'NLP & Transformers',
        description: 'RNNs, LSTMs, and the Transformer revolution.',
        type: 'theory',
        duration: '30h'
      },
      {
        id: 'dl-proj-digit',
        title: 'MNIST Digit Recognizer',
        description: 'Build a neural network to recognize handwritten digits.',
        type: 'project',
        duration: '10h',
        githubUrl: 'https://github.com/tensorflow/tensorflow/tree/master/tensorflow/examples/udacity'
      }
    ]
  },
  {
    id: 'ch-genai',
    title: 'Generative AI & LLMs',
    description: 'The frontier of modern AI.',
    topics: [
      {
        id: 'genai-llm-basics',
        title: 'Introduction to LLMs',
        description: 'Tokenization, Embeddings, and Prompt Engineering.',
        type: 'theory',
        duration: '15h'
      },
      {
        id: 'genai-rag',
        title: 'Retrieval Augmented Generation (RAG)',
        description: 'Connecting LLMs to external data.',
        type: 'theory',
        duration: '20h'
      },
      {
        id: 'genai-fine-tuning',
        title: 'Fine-tuning Large Language Models',
        description: 'LoRA, QLoRA, and PEFT techniques.',
        type: 'theory',
        duration: '25h'
      },
      {
        id: 'genai-proj-bot',
        title: 'Enterprise RAG Chatbot',
        description: 'Build a production-ready RAG chatbot with LangChain and Pinecone.',
        type: 'project',
        duration: '30h',
        githubUrl: 'https://github.com/pinecone-io/examples'
      }
    ]
  }
];

export const dayWisePlan = curriculum.flatMap(chapter =>
  chapter.topics.map((topic, index) => ({
    day: 0, // Will be calculated dynamically
    topicId: topic.id,
    chapterId: chapter.id,
    ...topic
  }))
).reduce((acc: any[], curr, i) => {
  // Simple heuristic for day assignment based on duration (approx 8h per day)
  const lastDay = acc.length > 0 ? acc[acc.length - 1].day : 1;
  const currentDayLoad = acc.filter(t => t.day === lastDay).reduce((sum, t) => sum + parseInt(t.duration), 0);

  const day = (currentDayLoad + parseInt(curr.duration) > 10) ? lastDay + 1 : lastDay;
  acc.push({ ...curr, day });
  return acc;
}, []);
