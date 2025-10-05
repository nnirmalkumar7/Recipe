# Creator Dashboard Documentation

## Overview

The Creator Dashboard is a specialized application for recipe creators and content contributors. It provides tools for recipe submission, management, and tracking the approval workflow.

## Application URL

- **Development**: http://localhost:3012
- **Port**: 3012

## Authentication

### Demo Credentials

- **Email**: `creator@recipe.com`
- **Password**: `creator123`
- **Role**: Creator

## Core Functionality

### 1. Recipe Submission

- **Recipe Creation Form**: Comprehensive form for new recipe submission
- **Rich Text Editor**: Format recipe descriptions and instructions
- **Image Upload**: Upload multiple recipe images
- **Ingredient Management**: Add, edit, and organize ingredients with quantities
- **Instruction Steps**: Create step-by-step cooking instructions
- **Metadata Input**: Set difficulty, cuisine type, cooking times, and tags

### 2. Recipe Management

- **My Recipes**: View all submitted recipes in one dashboard
- **Recipe Status Tracking**: Monitor approval workflow status:
  - Draft
  - Pending Review
  - Under Review
  - Quality Review
  - Approved for Publishing
  - Published
- **Edit Recipes**: Modify draft and rejected recipes
- **Delete Recipes**: Remove unwanted recipe submissions

### 3. Dashboard Analytics

- **Submission Statistics**: Track recipe submission metrics
- **Approval Rates**: View approval/rejection statistics
- **Performance Metrics**: Monitor recipe views and engagement
- **Revenue Tracking**: (Future feature) Track earnings from published recipes

### 4. Workflow Management

- **Review Comments**: View feedback from reviewers
- **Revision Requests**: Handle requests for recipe modifications
- **Resubmission**: Resubmit improved recipes after rejection
- **Version Control**: Track recipe versions and changes

## Navigation Structure

### Main Navigation

```
┌─ Dashboard (/)
├─ Submit Recipe (/submit)
├─ My Recipes (/my-recipes)
├─ Analytics (/analytics)
├─ Profile (/profile)
├─ Help (/help)
└─ Login (/login)
```

### Dashboard Sections

- **Header**: Navigation and user menu
- **Sidebar**: Quick access to main features
- **Main Content**: Context-sensitive content area
- **Notifications**: System alerts and updates

## Recipe Submission Workflow

### Step 1: Basic Information

```
┌─ Recipe Title
├─ Description
├─ Cuisine Type
├─ Difficulty Level
├─ Prep Time
├─ Cook Time
└─ Servings
```

### Step 2: Ingredients

```
┌─ Ingredient Name
├─ Quantity
├─ Unit of Measurement
├─ Optional Indicator
└─ Ingredient Notes
```

### Step 3: Instructions

```
┌─ Step Number
├─ Step Description
├─ Duration (optional)
├─ Temperature (optional)
└─ Tips/Notes
```

### Step 4: Media & Metadata

```
┌─ Recipe Images
├─ Video Upload (future)
├─ Tags
├─ Nutritional Information
└─ Recipe Notes
```

### Step 5: Review & Submit

```
┌─ Preview Recipe
├─ Validation Check
├─ Terms Agreement
└─ Submit for Review
```

## User Experience Features

### Intuitive Interface

- **Step-by-Step Process**: Guided recipe creation workflow
- **Auto-Save**: Automatic saving of draft recipes
- **Preview Mode**: Preview recipe before submission
- **Mobile Responsive**: Optimized for all device sizes

### Content Management

- **Rich Text Editing**: Format text with styling options
- **Drag & Drop**: Easy image and file uploads
- **Template System**: Pre-built recipe templates
- **Bulk Operations**: Manage multiple recipes efficiently

### Collaboration Features

- **Comment System**: Communicate with reviewers
- **Version History**: Track recipe changes over time
- **Collaboration Notes**: Internal notes and reminders
- **Review Tracking**: Monitor review progress

## Technical Architecture

### Frontend Stack

- **React 18**: Modern React with hooks and concurrent features
- **TypeScript**: Type-safe development
- **Vite**: Fast build tool and development server
- **Redux Toolkit**: State management for recipes and workflow
- **Modern.js SSR**: Server-side rendering (planned)

### State Management

```
Redux Store:
├─ auth: Creator authentication state
├─ recipes: Recipe drafts and submissions
├─ workflow: Review and approval tracking
└─ analytics: Performance metrics

Zustand Store:
├─ ui: Interface state and preferences
├─ editor: Recipe editor state
└─ uploads: File upload progress
```

### API Integration

- **Base URL**: http://localhost:8000/api
- **Authentication**: JWT token-based
- **Endpoints**:
  - `/recipes/submit` - Submit new recipes
  - `/recipes/my-recipes` - Get creator's recipes
  - `/workflow/status` - Track approval status
  - `/analytics/creator` - Get creator analytics

## Use Cases

### Primary Use Cases

#### UC-1: Submit New Recipe

**Actor**: Creator
**Goal**: Submit a new recipe for review and publication
**Precondition**: Creator is authenticated
**Steps**:

1. Creator navigates to "Submit Recipe"
2. Creator fills out recipe information form
3. Creator adds ingredients with quantities
4. Creator writes step-by-step instructions
5. Creator uploads recipe images
6. Creator reviews and submits recipe
7. System validates and queues for review

#### UC-2: Track Recipe Status

**Actor**: Creator
**Goal**: Monitor the approval status of submitted recipes
**Steps**:

1. Creator accesses "My Recipes" dashboard
2. System displays all submitted recipes with status
3. Creator can view detailed status information
4. Creator receives notifications for status changes

#### UC-3: Edit Draft Recipe

**Actor**: Creator
**Goal**: Modify a recipe before final submission
**Precondition**: Recipe is in draft status
**Steps**:

1. Creator selects draft recipe from dashboard
2. Creator modifies recipe information
3. Creator saves changes as draft
4. Creator can preview updated recipe
5. Creator submits when ready

#### UC-4: Respond to Review Feedback

**Actor**: Creator
**Goal**: Address reviewer comments and resubmit
**Precondition**: Recipe has been reviewed with feedback
**Steps**:

1. Creator receives notification of review comments
2. Creator views detailed feedback
3. Creator makes requested changes
4. Creator adds response to reviewer comments
5. Creator resubmits improved recipe

### Secondary Use Cases

#### UC-5: View Analytics

**Actor**: Creator
**Goal**: Monitor recipe performance and metrics
**Steps**:

1. Creator accesses analytics dashboard
2. System displays submission statistics
3. Creator views approval rates and trends
4. Creator analyzes popular recipes and tags

#### UC-6: Manage Creator Profile

**Actor**: Creator
**Goal**: Update profile and creator information
**Steps**:

1. Creator accesses profile settings
2. Creator updates bio, specialties, and contact info
3. Creator uploads profile photo
4. System saves profile changes

## Workflow States

### Recipe Status Flow

```
Draft → Pending Review → Under Review → Quality Review → Approved → Published
  ↓         ↓             ↓             ↓           ↓
Deleted   Rejected     Rejected     Rejected   Rejected
```

### Status Descriptions

- **Draft**: Recipe being created, not yet submitted
- **Pending Review**: Submitted, waiting for initial review
- **Under Review**: Being actively reviewed by content team
- **Quality Review**: Final quality check before approval
- **Approved**: Ready for publication
- **Published**: Live on the platform
- **Rejected**: Not approved, needs improvements

## Creator Requirements

### Content Guidelines

- **Original Content**: Recipes must be original or properly attributed
- **Clear Instructions**: Step-by-step instructions must be clear and detailed
- **Quality Images**: High-resolution images required
- **Accurate Information**: Cooking times and ingredients must be accurate
- **Appropriate Content**: Content must follow community guidelines

### Technical Requirements

- **Image Format**: JPEG, PNG supported (max 5MB per image)
- **Text Limits**: Title (100 chars), Description (500 chars)
- **Minimum Requirements**: At least 3 ingredients, 3 instruction steps
- **Validation**: All required fields must be completed

## Revenue Model (Future)

### Monetization Options

- **Recipe Sales**: Earn from recipe downloads/views
- **Premium Content**: Exclusive recipes for premium subscribers
- **Affiliate Marketing**: Earn from ingredient/equipment links
- **Sponsorships**: Partner with food brands
- **Courses**: Create cooking courses and tutorials

### Payment System

- **Revenue Sharing**: Percentage of platform revenue
- **Direct Tips**: Users can tip creators directly
- **Subscription Model**: Monthly earnings from subscribers
- **Performance Bonuses**: Extra earnings for popular content

## Quality Assurance

### Review Process

1. **Automated Checks**: Basic validation and duplicate detection
2. **Content Review**: Human review of recipe content
3. **Quality Assessment**: Testing of cooking instructions
4. **Final Approval**: Editorial approval for publication
5. **Performance Monitoring**: Post-publication quality tracking

### Quality Metrics

- **Accuracy Score**: Based on user feedback and testing
- **Clarity Rating**: How clear and easy to follow instructions are
- **Completeness**: All required information provided
- **Originality**: Uniqueness and creativity of the recipe

## Support & Resources

### Creator Support

- **Documentation**: Comprehensive creation guides
- **Video Tutorials**: Step-by-step video guides
- **Community Forum**: Creator community and discussion
- **Direct Support**: Contact creator support team
- **Best Practices**: Guidelines for successful submissions

### Learning Resources

- **Recipe Writing Tips**: How to write effective recipes
- **Photography Guide**: Taking great recipe photos
- **SEO Optimization**: Making recipes discoverable
- **Audience Engagement**: Building a following
- **Monetization Strategies**: Maximizing earnings

## Troubleshooting

### Common Issues

1. **Upload Problems**: Check file size and format
2. **Save Failures**: Verify network connection
3. **Validation Errors**: Review required fields
4. **Login Issues**: Clear cache and try again

### Technical Support

- **Bug Reports**: Report technical issues
- **Feature Requests**: Suggest new features
- **Account Issues**: Account-related problems
- **Payment Questions**: Revenue and payment inquiries

## Future Enhancements

### Planned Features

- **Video Uploads**: Support for cooking videos
- **Live Streaming**: Live cooking sessions
- **Collaboration Tools**: Co-author recipes with other creators
- **AI Assistance**: AI-powered recipe optimization
- **Mobile App**: Native mobile application
- **Voice Input**: Voice-to-text recipe creation

### Advanced Analytics

- **Detailed Metrics**: Advanced performance analytics
- **A/B Testing**: Test different recipe versions
- **Trend Analysis**: Identify popular cooking trends
- **Competitor Analysis**: Compare with other creators
- **Predictive Analytics**: Forecast recipe success
